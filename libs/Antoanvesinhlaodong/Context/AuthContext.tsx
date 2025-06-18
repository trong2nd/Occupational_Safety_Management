"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { AuthService } from "../services/AuthService";
import { UserInfoModel } from "@libs/shared/core/models/user/user-info.model";
import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";

interface AuthContextType {
  user: UserInfoModel | null;
  permissions: string[];
  hasPermission: (code: string) => boolean;
  setUser: (user: UserInfoModel | null) => void;
  setPermissions: (permissions: string[]) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  permissions: [],
  hasPermission: () => false,
  setUser: () => {},
  setPermissions: () => {},
  isLoading: true,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  const [user, setUser] = useState<UserInfoModel | null>(null);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const token = Cookies.get("accessToken");

        if (!token) {
          setIsLoading(false);
          return;
        }

        const data = await AuthService.getUserInfo();

        if (data) {
          setUser(data);
          setPermissions(
            data?.role?.subPermissions?.map((p: PermissionModel) => p.code) ||
              []
          );
        } else {
          setUser(null);
          setPermissions([]);
        }
      } catch (error) {
        console.error("Lỗi khi fetch user info:", error);
        setUser(null);
        setPermissions([]);
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  const hasPermission = (code: string) => {
    return permissions.includes(code);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        permissions,
        hasPermission,
        setUser,
        setPermissions,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
