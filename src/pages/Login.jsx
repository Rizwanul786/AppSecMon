import React, { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (error) {
      setError("");
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setError("");

  if (!form.username.trim()) {
    setError("Please enter your username or email.");
    return;
  }

  if (!form.password) {
    setError("Please enter your password.");
    return;
  }

  if (!captchaToken) {
    setError("Please complete the CAPTCHA.");
    return;
  }

  try {
    setLoading(true);

    const API_BASE_URL =
      import.meta.env.VITE_API_BASE ||
      "https://15.135.70.160";

    const response = await fetch(
      `${API_BASE_URL}/api/auth/login`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        // Important for our server-side session cookie
        credentials: "include",

        body: JSON.stringify({
          username: form.username.trim(),
          password: form.password,
          turnstile_token: captchaToken,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      if (Array.isArray(data.detail)) {
        const messages = data.detail.map((err) => {
          const field =
            err.loc?.[err.loc.length - 1] ||
            "field";

          return `${field}: ${err.msg}`;
        });

        throw new Error(messages.join("\n"));
      }

      if (
        typeof data.detail === "object" &&
        data.detail !== null
      ) {
        throw new Error(
          data.detail.message ||
          "Authentication failed."
        );
      }

      throw new Error(
        data.detail ||
        "Invalid username or password."
      );
    }

    navigate("/deep_sentry_scan");

  } catch (err) {
    setError(
      err?.message ||
      "Unable to authenticate. Please try again."
    );

    // Turnstile tokens are single-use.
    // Reset it after a failed request.
    setCaptchaToken("");

  } finally {
    setLoading(false);
  }
};

  return (
    <div className="login-page">

      {/* Background grid */}
      <div className="login-grid"></div>

      {/* Glow effects */}
      <div className="login-glow login-glow-one"></div>
      <div className="login-glow login-glow-two"></div>


      {/* ================= NAVBAR ================= */}

      <header className="login-navbar">

        <div
          className="login-brand"
          onClick={() => navigate("/")}
        >

          <div className="login-brand-icon">
            ⌁
          </div>

          <div>

            <div className="login-brand-name">
              DeepSecure
            </div>

            <div className="login-brand-subtitle">
              APPLICATION SECURITY PLATFORM
            </div>

          </div>

        </div>


        <button
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

      </header>


      {/* ================= MAIN ================= */}

      <main className="login-main">

        {/* ================= LEFT SIDE ================= */}

        <section className="login-info">

          <div className="login-status">

            <span className="login-status-dot"></span>

            SECURE AUTHENTICATION

          </div>


          <h1>

            Secure access to your

            <span>
              security platform.
            </span>

          </h1>


          <p className="login-description">

            Sign in to access your Web Application Audit
            dashboard, security scans, vulnerability findings
            and detailed assessment reports.

          </p>


          {/* Security points */}

          <div className="security-points">

            <SecurityPoint
              icon="✓"
              title="Protected access"
              text="Authentication is required before accessing security assessments."
            />

            <SecurityPoint
              icon="◈"
              title="Centralized auditing"
              text="Manage web application and API security assessments from one dashboard."
            />

            <SecurityPoint
              icon="▣"
              title="Detailed reporting"
              text="Review findings, evidence, severity and remediation recommendations."
            />

          </div>


          <div style={{cursor:"pointer"}} onClick={()=>navigate("/register")} className="security-notice">

            <div className="notice-icon">
              !
            </div>

            <div>

              <strong>
                Authorized access only
              </strong>

              <p>
                This platform is intended for authorized
                security assessment and auditing activities.
              </p>

            </div>

          </div>

        </section>


        {/* ================= LOGIN CARD ================= */}

        <section className="login-card-wrapper">

          <div className="login-card">

            <div className="login-card-header">

              <div className="login-card-icon">
                ◉
              </div>

              <div>

                <h2>
                  Sign in
                </h2>

                <p>
                  Access your security dashboard
                </p>

              </div>

            </div>


            {/* Error */}

            {error && (

              <div className="login-error">

                <span>
                  !
                </span>

                <div>
                  {error}
                </div>

              </div>

            )}


            <form
              onSubmit={handleSubmit}
              className="login-form"
            >

              {/* Username */}

              <div className="form-group">

                <label htmlFor="username">
                  USERNAME / EMAIL
                </label>

                <div className="input-wrapper">

                  <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Enter your username or email"
                    value={form.username}
                    onChange={handleChange}
                    autoComplete="username"
                    disabled={loading}
                  />

                </div>

              </div>


              {/* Password */}

              <div className="form-group">

                <div className="password-label">

                  <label htmlFor="password">
                    PASSWORD
                  </label>

                  <button
                    type="button"
                    className="forgot-password"
                    onClick={() =>
                      navigate("/forgot-password")
                    }
                  >
                    Forgot password?
                  </button>

                </div>


                <div className="input-wrapper">

                  <input
                    id="password"
                    name="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        (prev) => !prev
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? "◉" : "◎"}
                  </button>

                </div>

              </div>



              {/* Remember */}

              <label className="remember-row">

                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                  disabled={loading}
                />

                <span className="custom-checkbox"></span>

                <span>
                  Remember me
                </span>

              </label>

                {/* CAPTCHA */}
                <div className="login-captcha">

                  <Turnstile
                    siteKey={
                      import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAESnW7F212-Mfqd-"
                    }

                    onSuccess={(token) => {
                      setCaptchaToken(token);
                      setError("");
                    }}

                    onExpire={() => {
                      setCaptchaToken("");
                    }}

                    onError={() => {
                      setCaptchaToken("");

                      setError(
                        "CAPTCHA failed. Please try again."
                      );
                    }}
                  />

                </div>


              {/* Submit */}

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading || !captchaToken}
                >
                  {loading ? (
                    <>
                      <span className="button-spinner"></span>
                      Authenticating...
                    </>
                  ) : (
                    <>
                      Sign in
                      <span>→</span>
                    </>
                  )}
                </button>

            </form>



            {/* Bottom */}

            <div className="login-card-footer">

              <span className="footer-lock">
                ◈
              </span>

              <span>
                Your connection is protected 
              </span>
              
              <span onClick={()=>navigate("/register")} style={{color:"green",fontSize:"12px",textDecoration:"underline",cursor:"pointer"}}>Create New Account</span>

            </div>
            
            

          </div>


          {/* Version */}

          <div className="platform-version">

            <span>
              WebSecure
            </span>

            <span>
              •
            </span>

            <span>
              Security Assessment Platform
            </span>

          </div>

        </section>

      </main>

    </div>
  );
};


/* ============================================================
   SECURITY POINT
============================================================ */

const SecurityPoint = ({
  icon,
  title,
  text,
}) => {

  return (

    <div className="security-point">

      <div className="security-point-icon">
        {icon}
      </div>

      <div>

        <h3>
          {title}
        </h3>

        <p>
          {text}
        </p>

      </div>

    </div>

  );
};


export default Login;