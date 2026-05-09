import { useState } from "react";

const AuthForm = ({ mode, onSubmit, loading, error }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const isRegister = mode === "register";

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl"
    >
      <h1 className="text-2xl font-bold text-zinc-100">
        {isRegister ? "Create Account" : "Welcome Back"}
      </h1>

      {isRegister ? (
        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(event) => handleChange("name", event.target.value)}
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-blue-500"
          required
        />
      ) : null}

      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(event) => handleChange("email", event.target.value)}
        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-blue-500"
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={(event) => handleChange("password", event.target.value)}
        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-blue-500"
        required
      />

      {error ? <p className="text-sm text-red-400">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
      >
        {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
      </button>
    </form>
  );
};

export default AuthForm;
