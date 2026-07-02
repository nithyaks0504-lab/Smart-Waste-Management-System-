import React, { createContext, useContext, useMemo, useState } from "react";
import { api } from "../api/http.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("smartWasteToken"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("smartWasteUser");
    return saved ? JSON.parse(saved) : null;
  });

  async function login(payload) {
    const { data } = await api.post("/auth/login", payload);
    localStorage.setItem("smartWasteToken", data.token);
    localStorage.setItem("smartWasteUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  async function register(payload) {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("smartWasteToken", data.token);
    localStorage.setItem("smartWasteUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.removeItem("smartWasteToken");
    localStorage.removeItem("smartWasteUser");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({ token, user, isAdmin: user?.role === "ADMIN", login, register, logout }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
