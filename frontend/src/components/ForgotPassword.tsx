import { useState } from "react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    const res = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/auth/forgot-password`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }
    );
    const data = await res.json();
    setLoading(false);
    setMsg(data.message || data.error);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="border p-2 w-full"
        required
      />
      <button
        type="submit"
        className={`bg-blue-500 text-white px-4 py-2 ${
          loading ? "opacity-50" : ""
        }`}
        disabled={loading}
      >
        Send Reset Link
      </button>
      {msg && <p>{msg}</p>}
    </form>
  );
};
export default ForgotPassword;
