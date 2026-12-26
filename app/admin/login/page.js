
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: username.trim().toLowerCase(),
          password: password,
        });

      if (loginError) {
        console.error("Supabase login error:", loginError);
        setError(loginError.message);
        return;
      }

      if (!data?.user || !data?.session) {
        setError("Login failed. Please try again.");
        return;
      }

      // Verify the authenticated account is the configured admin.
      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_LOGIN_EMAIL
        ?.trim()
        .toLowerCase();

      if (
        !adminEmail ||
        data.user.email?.toLowerCase() !== adminEmail
      ) {
        await supabase.auth.signOut();
        setError("This account is not authorized as an administrator.");
        return;
      }

      router.replace("/admin/dashboard");
      router.refresh();

    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <div style={styles.card}>

        <div style={styles.brand}>
          <div style={styles.logo}>D</div>
          <h2>DIVINE PHARMA</h2>
          <p>ADMINISTRATION PORTAL</p>
        </div>

        <div style={styles.heading}>
          <h1>Welcome Back</h1>
          <p>Sign in to access your administration portal.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div style={styles.field}>
            <label htmlFor="username">Email Address</label>
            <input
              id="username"
              type="email"
              placeholder="Enter your email address"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              disabled={loading}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="password">Password</label>

            <div style={styles.passwordWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                disabled={loading}
                style={styles.passwordInput}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.toggle}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div style={styles.error}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Signing in..." : "Sign In  →"}
          </button>

        </form>

        <p style={styles.security}>
          <span style={styles.dot}></span>
          Secure Administrator Login
        </p>

        <p style={styles.footer}>
          © 2026 Divine Pharma. All rights reserved.
        </p>

      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "linear-gradient(135deg, #edf3ff, #f8faff)",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  },

  card: {
    width: "100%",
    maxWidth: "460px",
    padding: "42px 38px 28px",
    background: "#fff",
    borderRadius: "18px",
    border: "1px solid #e0e9f8",
    boxShadow: "0 20px 60px rgba(30,64,175,0.10)",
    boxSizing: "border-box",
  },

  brand: {
    textAlign: "center",
    marginBottom: "38px",
  },

  logo: {
    width: "60px",
    height: "60px",
    margin: "0 auto 15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg,#1d4ed8,#1e40af)",
    color: "#fff",
    fontSize: "32px",
    fontWeight: "bold",
    borderRadius: "15px",
  },

  brandName: {
    color: "#172554",
  },

  heading: {
    marginBottom: "28px",
  },

  field: {
    marginBottom: "22px",
  },

  input: {
    width: "100%",
    height: "52px",
    padding: "0 15px",
    marginTop: "9px",
    border: "1px solid #d7e3f5",
    borderRadius: "9px",
    background: "#f8faff",
    fontSize: "14px",
    boxSizing: "border-box",
  },

  passwordWrapper: {
    position: "relative",
    marginTop: "9px",
  },

  passwordInput: {
    width: "100%",
    height: "52px",
    padding: "0 65px 0 15px",
    border: "1px solid #d7e3f5",
    borderRadius: "9px",
    background: "#f8faff",
    fontSize: "14px",
    boxSizing: "border-box",
  },

  toggle: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    color: "#1d4ed8",
    fontWeight: "bold",
    cursor: "pointer",
  },

  button: {
    width: "100%",
    height: "53px",
    marginTop: "10px",
    background: "linear-gradient(135deg,#1d4ed8,#1e40af)",
    color: "#fff",
    border: "none",
    borderRadius: "9px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  error: {
    padding: "12px",
    marginBottom: "18px",
    borderRadius: "8px",
    background: "#fff0f0",
    color: "#c62828",
    border: "1px solid #ffcaca",
    fontSize: "13px",
  },

  security: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "9px",
    color: "#8494b5",
    fontSize: "12px",
    marginTop: "28px",
  },

  dot: {
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    background: "#2563eb",
  },

  footer: {
    textAlign: "center",
    color: "#98a2b3",
    fontSize: "11px",
    marginTop: "28px",
  },
};
