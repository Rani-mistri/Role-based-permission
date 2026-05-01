// ─── Cookie Keys ───────────────────────
export const COOKIE_KEYS = {
  ACCESS_TOKEN:  "access_token",
  REFRESH_TOKEN: "refresh_token",
} as const;


// ─── App Routes ─────────────────────────────
export const ROUTES = {
  LOGIN:     "/login",
  REGISTER:  "/register",
  DASHBOARD: "/dashboard",
  Forgot_Password:"/forget_password",
  EDIT_PROFILE:"/update_profile",
  PROFILE:"/profile",
  SETTINGS:"/setting",
  VERYFI_2FA:"/verify-2fa"
} as const;


// ─── Token Config ───────
export const TOKEN_CONFIG = {
  ACCESS_EXPIRES_SECONDS: 60, // 15 minutes
  REFRESH_EXPIRES_DAYS:   7,
} as const;

export interface Tokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;   
  tokenType: string;   
}


// ─── API Endpoints ──────
export const API_ENDPOINTS = {
  LOGIN:    "/auth/login",
  ME: "/me", 
} as const;
