import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { User } from "@/types/store";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  login: (email: string, role: "admin" | "consumer") => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  // Load user from local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("aroma_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, role: "admin" | "consumer") => {
    // Mock user creation
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === "admin" ? "Admin User" : "Consumer User",
      email,
      role,
      address: role === "consumer" ? "123 Aroma Street, Fragrance City" : undefined,
      phone: role === "consumer" ? "555-0123" : undefined,
    };

    setUser(newUser);
    localStorage.setItem("aroma_user", JSON.stringify(newUser));
    
    toast({
      title: "Welcome back!",
      description: `Logged in as ${role}`,
    });

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("aroma_user");
    toast({
      title: "Logged out",
      description: "See you soon!",
    });
    navigate("/login");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("aroma_user", JSON.stringify(updatedUser));
      toast({
        title: "Profile Updated",
        description: "Your changes have been saved.",
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
