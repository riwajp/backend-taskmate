import { Navigate } from "react-router";
import useAuthStore from "../stores/authStore";
import { useEffect, useState } from "react";
import type { JSX } from "react";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = useAuthStore((s) => s.token);
  const [valid, setValid] = useState<boolean | null>(null);

  useEffect(() => {
    const checkToken = async () => {
      if (!token) {
        console.log("No token found");
        setValid(false);
        return;
      }

      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/auth/verify`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        console.log(data);
        setValid(data.valid);
      } catch {
        setValid(false);
      }
    };
    checkToken();
  }, [token]);

  if (valid === null) return <div>Loading...</div>; // or a spinner
  return valid ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
