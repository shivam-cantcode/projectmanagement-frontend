import React, { createContext, useContext, useEffect, useState } from "react";
import client from "../api/client";

type User = {
  _id: string;
  username?: string;
  email?: string;
  isEmailVerified?: boolean;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  register: (
    email: string,
    username: string,
    password: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  // @ts-ignore
  register: async () => {},
  // @ts-ignore
  login: async () => {},
  // @ts-ignore
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCurrentUser = async () => {
    try {
      const { data } = await client.get("/auth/current-user");
      setUser(data?.data?.user ?? null);
    } catch (e) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const register = async (
    email: string,
    username: string,
    password: string,
  ) => {
    try {
      console.log("Registering user with:", { email, username });
      const { data } = await client.post("/auth/register", {
        email,
        username,
        password,
      });
      console.log("Registration successful:", data);
      return data;
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    const { data } = await client.post("/auth/login", { email, password });
    const accessToken = data?.data?.accessToken;
    if (accessToken) {
      client.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    }
    setUser(data?.data?.user ?? null);
  };

  const logout = async () => {
    await client.post("/auth/logout");
    setUser(null);
    delete client.defaults.headers.common.Authorization;
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
