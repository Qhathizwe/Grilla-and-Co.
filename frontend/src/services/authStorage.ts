
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

export interface AuthUser {
  id: number;
  first_name: string;
  surname: string;
  email: string;
  phone: string;
  delivery_address: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}

const SESSION_KEY = "grilla_auth_session";

export const saveSession = async (session: AuthSession) => {
  const value = JSON.stringify(session);

  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SESSION_KEY, value);
    }
    return;
  }

  await SecureStore.setItemAsync(SESSION_KEY, value);
};

export const loadSession = async (): Promise<AuthSession | null> => {
  let value: string | null = null;

  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      value = window.localStorage.getItem(SESSION_KEY);
    }
  } else {
    value = await SecureStore.getItemAsync(SESSION_KEY);
  }

  if (!value) return null;

  try {
    return JSON.parse(value) as AuthSession;
  } catch {
    await clearSession();
    return null;
  }
};

export const clearSession = async () => {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_KEY);
    }
    return;
  }

  await SecureStore.deleteItemAsync(SESSION_KEY);
};
