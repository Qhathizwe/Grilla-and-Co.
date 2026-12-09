
import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
    createUser,
    findUserByEmail,
} from "../services/userService.js";

const getJwtSecret = () => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error("JWT_SECRET is missing from .env");
    }

    return secret;
};

const createToken = (userId: number) => {
    return jwt.sign(
        { sub: userId },
        getJwtSecret(),
        { expiresIn: "7d" }
    );
};

export const register = async (req: Request, res: Response) => {
    try {
        const {
            firstName,
            surname,
            email,
            phone,
            deliveryAddress,
            password,
            confirmPassword,
        } = req.body;

        if (
            !firstName ||
            !surname ||
            !email ||
            !phone ||
            !deliveryAddress ||
            !password ||
            !confirmPassword
        ) {
            return res.status(400).json({
                message: "Please complete all registration fields.",
            });
        }

        const normalizedEmail = String(email).trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email address.",
            });
        }
        // Validation (accepts 10 digits starting with 0, or +27 followed by 9 digits)
        const saPhoneRegex = /^(0[6-8][0-9]{8}|\+27[6-8][0-9]{8})$/;

        if (!saPhoneRegex.test(phone)) {
            return res.status(400).json({ error: "Invalid South African phone number" });
        }


        if (String(password).length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters.",
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match.",
            });
        }

        const existingUser = await findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists.",
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const user = await createUser(
            String(firstName).trim(),
            String(surname).trim(),
            normalizedEmail,
            String(phone).trim(),
            String(deliveryAddress).trim(),
            passwordHash
        );

        const token = createToken(user.id);

        return res.status(201).json({
            message: "Registration successful.",
            token,
            user,
        });
    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Registration failed. Please try again.",
        });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required.",
            });
        }

        const normalizedEmail = String(email).trim().toLowerCase();

        const user = await findUserByEmail(normalizedEmail);

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password.",
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password.",
            });
        }

        const token = createToken(user.id);

        const safeUser = {
            id: user.id,
            first_name: user.first_name,
            surname: user.surname,
            email: user.email,
            phone: user.phone,
            delivery_address: user.delivery_address,
        };

        return res.status(200).json({
            message: "Login successful.",
            token,
            user: safeUser,
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Login failed. Please try again.",
        });
    }
};
