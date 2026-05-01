import { User, Permission } from "@/types/auth.types";

export interface AuthState {
  user: User | null;
  permissions: Permission[];
  loading: boolean;
}

export type AuthAction =
  | { type: "SET_USER"; payload: User | null }
  | { type: "SET_PERMISSIONS"; payload: Permission[] }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "LOGOUT" };

export const initialState: AuthState = {
  user: null,
  permissions: [],
  loading: true,
};

export const authReducer = (
  state: AuthState,
  action: AuthAction
): AuthState => {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };

case "SET_PERMISSIONS":
  return {
    ...state,
    permissions: [...(action.payload || [])], 
  };


    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "LOGOUT":
      return {
        user: null,
        permissions: [],
        loading: false,
      };

    default:
      return state;
  }
};