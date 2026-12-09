import { Platform } from "react-native";

const WEB_API_URL = "http://localhost:7001/api";

const MOBILE_API_URL = process.env.EXPO_PUBLIC_API_URL;

const API_URL =
  Platform.OS === "web"
    ? WEB_API_URL
    : MOBILE_API_URL || "http://192.168.8.3:7001/api";

export default API_URL;