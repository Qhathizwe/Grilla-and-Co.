
import { pool } from "../config/database.js";
import { User } from "../types/userTypes.js";


export const createUserTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      surname VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(30) NOT NULL,
      delivery_address TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
  console.log("Users table is ready.");
};

export const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0] as User | undefined;
};

export const createUser = async (
  firstName: string,
  surname: string,
  email: string,
  phone: string,
  deliveryAddress: string,
  passwordHash: string
) => {
  const result = await pool.query(
    `INSERT INTO users
      (first_name, surname, email, phone, delivery_address, password_hash)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, first_name, surname, email, phone, delivery_address`,
    [
      firstName,
      surname,
      email,
      phone,
      deliveryAddress,
      passwordHash,
    ]
  );

  return result.rows[0];
};
