import React, { createContext, useContext, useState, useEffect } from "react";
import { useLocation } from "wouter";

interface User {
  id: string;
  email: string;
  fullName: string;
  userType: "parent" | "specialist";
  phone?: string;
  avatar?: string;
}

interface Specialist {
  id: string;
  userId: string;
  specialistType: string;
  licenseNumber?: string;
  bio?: string;
  yearsOfExperience?: number;
  rating?: number;
  hourlyRate?: number;
  availableOnline?: boolean;
}

interface AuthContextType {
  user: User | null;
  specialist: Specialist | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [specialist, setSpecialist] = useState<Specialist | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem("rafeeq_user");
    const storedSpecialist = localStorage.getItem("rafeeq_specialist");
    
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
        if (storedSpecialist) {
          setSpecialist(JSON.parse(storedSpecialist));
        }
      } catch (error) {
        localStorage.removeItem("rafeeq_user");
        localStorage.removeItem("rafeeq_specialist");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "فشل تسجيل الدخول");
      }

      const data = await response.json();
      setUser(data.user);
      localStorage.setItem("rafeeq_user", JSON.stringify(data.user));

      if (data.specialist) {
        setSpecialist(data.specialist);
        localStorage.setItem("rafeeq_specialist", JSON.stringify(data.specialist));
        setLocation("/specialist-dashboard");
      } else {
        setLocation("/dashboard-rafeeq");
      }
    } catch (error) {
      throw error;
    }
  };

  const register = async (data: any) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "فشل التسجيل");
      }

      const result = await response.json();
      setUser(result.user);
      localStorage.setItem("rafeeq_user", JSON.stringify(result.user));

      if (result.user.userType === "specialist") {
        setLocation("/specialist-dashboard");
      } else {
        setLocation("/dashboard-rafeeq");
      }
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setSpecialist(null);
    localStorage.removeItem("rafeeq_user");
    localStorage.removeItem("rafeeq_specialist");
    setLocation("/");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        specialist,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
