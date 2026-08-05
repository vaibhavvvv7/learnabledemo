"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

export interface ParentUser {
  id?: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthContextType {
  user: ParentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_SESSION_KEY = "learnable_parent_session";
const LOCAL_STORAGE_USERS_KEY = "learnable_registered_parents";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ParentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function initializeAuth() {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user && mounted) {
            const metadata = session.user.user_metadata || {};
            setUser({
              id: session.user.id,
              email: session.user.email || "",
              firstName: metadata.firstName || metadata.first_name || "Parent",
              lastName: metadata.lastName || metadata.last_name || "",
            });
          }

          const { data: authListener } = supabase.auth.onAuthStateChange(
            (_event, session) => {
              if (mounted) {
                if (session?.user) {
                  const metadata = session.user.user_metadata || {};
                  setUser({
                    id: session.user.id,
                    email: session.user.email || "",
                    firstName: metadata.firstName || metadata.first_name || "Parent",
                    lastName: metadata.lastName || metadata.last_name || "",
                  });
                } else {
                  setUser(null);
                }
              }
            }
          );

          return () => {
            authListener.subscription.unsubscribe();
          };
        } catch {
          // Fallback to local session if Supabase fails
        }
      }

      // Local storage session restoration for offline/dev mode
      if (mounted) {
        try {
          const storedSession = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
          if (storedSession) {
            setUser(JSON.parse(storedSession));
          }
        } catch {}
        setIsLoading(false);
      }
    }

    initializeAuth().then(() => {
      if (mounted) setIsLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

        if (error) {
          return { success: false, error: error.message };
        }

        if (data.user) {
          const metadata = data.user.user_metadata || {};
          const loggedInUser: ParentUser = {
            id: data.user.id,
            email: data.user.email || trimmedEmail,
            firstName: metadata.firstName || metadata.first_name || "Parent",
            lastName: metadata.lastName || metadata.last_name || "",
          };
          setUser(loggedInUser);
          return { success: true };
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to sign in.";
        return { success: false, error: msg };
      }
    }

    // Local authentication logic for dev/offline mode
    try {
      const storedUsersRaw = localStorage.getItem(LOCAL_STORAGE_USERS_KEY);
      const storedUsers: Record<string, { password: string; user: ParentUser }> = storedUsersRaw
        ? JSON.parse(storedUsersRaw)
        : {};

      const existingRecord = storedUsers[trimmedEmail];
      if (existingRecord) {
        if (existingRecord.password !== password) {
          return { success: false, error: "Invalid email or password." };
        }
        setUser(existingRecord.user);
        localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(existingRecord.user));
        return { success: true };
      }

      // Default demo login for testing
      const demoUser: ParentUser = {
        id: "demo-parent-1",
        email: trimmedEmail,
        firstName: trimmedEmail.split("@")[0],
        lastName: "Parent",
      };
      setUser(demoUser);
      localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(demoUser));
      return { success: true };
    } catch {
      return { success: false, error: "Unable to process login." };
    }
  };

  const register = async (
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: {
              firstName,
              lastName,
            },
          },
        });

        if (error) {
          return { success: false, error: error.message };
        }

        if (data.user) {
          const registeredUser: ParentUser = {
            id: data.user.id,
            email: data.user.email || trimmedEmail,
            firstName,
            lastName,
          };
          setUser(registeredUser);
          return { success: true };
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to register account.";
        return { success: false, error: msg };
      }
    }

    // Local registration logic for dev/offline mode
    try {
      const newUser: ParentUser = {
        id: `local-${Date.now()}`,
        email: trimmedEmail,
        firstName,
        lastName,
      };

      const storedUsersRaw = localStorage.getItem(LOCAL_STORAGE_USERS_KEY);
      const storedUsers: Record<string, { password: string; user: ParentUser }> = storedUsersRaw
        ? JSON.parse(storedUsersRaw)
        : {};

      storedUsers[trimmedEmail] = { password, user: newUser };
      localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(storedUsers));
      localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(newUser));
      setUser(newUser);
      return { success: true };
    } catch {
      return { success: false, error: "Unable to complete registration." };
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch {}
    }

    try {
      localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
    } catch {}

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
