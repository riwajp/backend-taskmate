import { useState } from "react";
import { Link, useParams } from "react-router";

const ResetPassword = () => {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    const res = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/auth/reset-password`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      }
    );
    setLoading(false);
    const data = await res.json();
    if (res.ok) setSuccess(true);
    setMsg(data.message || data.error);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="New password"
        className="border p-2 w-full"
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2"
        disabled={loading}
      >
        Reset Password
      </button>
      {msg && <p>{msg}</p>}
      {success && (
        <Link to="/login" className="text-blue-500 underline">
          Go to Login
        </Link>
      )}
    </form>
  );
};
export default ResetPassword;
