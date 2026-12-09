
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import API_URL from "../../constant/api";

import {
  AuthSession,
  AuthUser,
  saveSession,
  loadSession,
  clearSession,
} from "../../services/authStorage";

interface RegisterData {
  firstName: string;
  surname: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  password: string;
  confirmPassword: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isRestoring: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  isRestoring: true,
  error: null,
};

const getErrorMessage = async (response: Response) => {
  const data = await response.json();

  return data.message || data.error || "Something went wrong.";
};

export const registerUser = createAsyncThunk<
  AuthSession,
  RegisterData,
  { rejectValue: string }
>(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        return rejectWithValue(await getErrorMessage(response));
      }

      const data: AuthResponse = await response.json();

      const session: AuthSession = {
        token: data.token,
        user: data.user,
      };

      await saveSession(session);

      return session;
    } catch {
      return rejectWithValue(
        "Unable to connect to the server. Please try again."
      );
    }
  }
);

export const loginUser = createAsyncThunk<
  AuthSession,
  LoginData,
  { rejectValue: string }
>(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        return rejectWithValue(await getErrorMessage(response));
      }

      const data: AuthResponse = await response.json();

      const session: AuthSession = {
        token: data.token,
        user: data.user,
      };

      await saveSession(session);

      return session;
    } catch {
      return rejectWithValue(
        "Unable to connect to the server. Please try again."
      );
    }
  }
);

export const restoreSession = createAsyncThunk(
  "auth/restoreSession",
  async () => {
    try {
      return await loadSession();
    } catch {
      return null;
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    await clearSession();
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Registration
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Registration failed.";
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed.";
      })

      // Restore saved session
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isRestoring = false;

        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
        }
      })

      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.error = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;

export default authSlice.reducer;
