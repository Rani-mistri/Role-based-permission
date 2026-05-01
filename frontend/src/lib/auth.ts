
import Cookies from "js-cookie";

export const saveToken = (token: string) => {
  Cookies.set("accessToken", token);
};

export const getAccessToken = () => {
  return Cookies.get("accessToken");
};

export const clearTokens = () => {
  Cookies.remove("accessToken");
};