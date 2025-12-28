import { useState } from "react";

/**
 * Register component with:
 * - password strength checker
 * - show/hide password toggle (SVG icons)
 * - tidy layout (no stray white bar)
 */
export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [strength, setStrength] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function checkStrength(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    if (score <= 1) return "Weak";
    if (score <= 3) return "Medium";
    return "Strong";
  }

  const handlePassword = (e) => {
    const value = e.target.value;
    setPassword(value);
    setStrength(checkStrength(value));
  };

  async function submit(e) {
    e.preventDefault();
    setMsg("");

    if (strength === "Weak") {
      setMsg("❌ Password is too weak. Try something stronger.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      setMsg("✅ Registered successfully!");
      setUsername("");
      setPassword("");
      setStrength("");
    } catch (err) {
      setMsg("❌ " + err.message);
    }
  }

  return (
    <div className="form-card register-card">
      <h2>Register</h2>

      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        {/* Password with inline SVG eye button */}
        <div className="password-wrapper">
          <input
            className="password-input"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={handlePassword}
            required
            aria-label="Password"
          />

          <button
            type="button"
            className="eye-btn"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            title={showPassword ? "Hide password" : "Show password"}
          >
            {/* Cute SVG icons (eye / eye-off) */}
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#34495e"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-5 0-9.27-3-11-7 1.13-2.6 2.98-4.68 5.2-6.03"></path>
                <path d="M1 1l22 22"></path>
                <path d="M9.88 9.88A3 3 0 0 0 14.12 14.12"></path>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#34495e"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </button>
        </div>

        {/* Strength Text */}
        {password && (
          <div className="strength-row">
            <div
              className={`strength-bar ${
                strength === "Weak"
                  ? "strength-weak"
                  : strength === "Medium"
                  ? "strength-medium"
                  : "strength-strong"
              }`}
              aria-hidden="true"
            />
            <p
              className="strength-text"
              style={{
                color:
                  strength === "Weak"
                    ? "red"
                    : strength === "Medium"
                    ? "orange"
                    : "green",
              }}
            >
              {strength} password
            </p>
          </div>
        )}

        <button type="submit" className="submit-btn">
          Register
        </button>
      </form>

      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}
