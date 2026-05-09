import { useState } from "react";
import AuthForm from "../components/AuthForm";
import { loginUser, registerUser } from "../services/api";

const LoginPage = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isRegister = mode === "register";

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");
    try {
      const payload = isRegister
        ? {
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }
        : {
            email: formData.email,
            password: formData.password,
          };

      const response = isRegister
        ? await registerUser(payload)
        : await loginUser(payload);

      onAuthSuccess(response.token);
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 py-10">
      <div className="w-full max-w-md">
        <AuthForm
          mode={mode}
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
        />

        <button
          onClick={() => {
            setError("");
            setMode(isRegister ? "login" : "register");
          }}
          className="mt-4 w-full text-sm text-zinc-300 underline underline-offset-4 hover:text-zinc-100"
        >
          {isRegister
            ? "Already have an account? Login"
            : "New here? Create an account"}
        </button>
      </div>
    </main>
  );
};

export default LoginPage;
