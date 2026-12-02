import React, { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { useNavigate } from "react-router-dom";

import "./Register.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    mobile_number: "",
    password: "",
    confirm_password: "",
    declaration:true,
  });

  const handleCheck = (e) => {
  setForm((prev) => ({
    ...prev,
    declaration: e.target.checked,
  }));
};

  const [captchaToken, setCaptchaToken] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");


  const handleChange = (event) => {

    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };


  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      form.password !==
      form.confirm_password
    ) {
      setError(
        "Passwords do not match."
      );
      return;
    }

    if (!captchaToken) {
      setError(
        "Please complete the CAPTCHA."
      );
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          credentials: "include",

          body: JSON.stringify({
            username:
              form.username.trim(),

            email:
              form.email.trim(),

            mobile_number:
              form.mobile_number.trim(),

            password:
              form.password,

            confirm_password:
              form.confirm_password,

            turnstile_token:
              captchaToken,
          }),
        }
      );


      const data =
        await response.json();


        if (!response.ok) {
            if (Array.isArray(data.detail)) {
                const messages = data.detail.map((err) => {
                    const field = Array.isArray(err.loc)
                        ? err.loc[err.loc.length - 1]
                        : "field";

                    return `${field}: ${err.msg}`;
                });

                throw new Error(messages.join("\n"));
            }

            throw new Error(
                data.detail || "Registration failed."
            );
        }


      setSuccess(
        "Account created successfully. You can now login."
      );


      setForm({
        username: "",
        email: "",
        mobile_number: "",
        password: "",
        confirm_password: "",
      });

      setCaptchaToken("");


      // Optional redirect
      setTimeout(() => {
        navigate("/login");
      }, 1500);


    } catch (error) {

      setError(
        error.message ||
        "Unable to create account."
      );

    } finally {

      setLoading(false);
    }
  };


  return (
    <div className="register-page">

      <div className="register-card">

        <div className="register-header">

          <h1>
            Create Account
          </h1>

          <p>
            Create your security scanner account
          </p>

        </div>


        {error && (
            <div className="register-error">
                {error.split("\n").map((message, index) => (
                    <div key={index}>{message}</div>
                ))}
            </div>
        )}


        {success && (
          <div className="register-success">
            {success}
          </div>
        )}


        <form
          onSubmit={handleSubmit}
          className="register-form"
        >

          {/* Username */}

          <div className="form-group">

            <label>
              Username
            </label>

            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              autoComplete="username"
              required
              minLength={3}
              maxLength={100}
            />

          </div>


          {/* Email */}

          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              autoComplete="email"
              required
            />

          </div>


          {/* Mobile */}

          <div className="form-group">

            <label>
              Mobile Number
            </label>

            <input
              type="tel"
              name="mobile_number"
              value={form.mobile_number}
              onChange={handleChange}
              placeholder="+919876543210"
              autoComplete="tel"
              required
            />

          </div>


          {/* Password */}

          <div className="form-group">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={128}
            />

          </div>


          {/* Confirm password */}

          <div className="form-group">

            <label>
              Confirm Password
            </label>

            <input
              type="password"
              name="confirm_password"
              value={form.confirm_password}
              onChange={handleChange}
              placeholder="Confirm password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={128}
            />

          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="legal_declaration"
                checked="true"
                onChange={handleCheck}
                required
              />

              <span style={{fontSize:"11px"}}>
                I confirm that I will not use this site for any illegal,
                unauthorized, or malicious activities. I will use this
                service only for websites and systems that I own or have
                explicit permission to test.
              </span>
            </label>
          </div>



          {/* Turnstile */}

          <div className="captcha-wrapper">

            <Turnstile
              siteKey={TURNSTILE_SITE_KEY}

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
            disabled={
              loading ||
              !captchaToken
            }
            className="register-button"
          >

            {loading
              ? "Creating Account..."
              : "Create Account"}

          </button>

        </form>


        <div className="login-link">

          Already have an account?

          <button
            type="button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}