"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface FormErrors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (errors[id as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 400);
  };

  return (
    <div className="auth-page container">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-badge" aria-hidden="true">✦</span>
          <h1>Welcome back to LearnAble</h1>
          <p className="auth-subtitle">
            Log in to manage learning paths, track progress, and support your learner.
          </p>
        </div>

        {isSubmitted ? (
          <div className="auth-success-box" role="region" aria-live="polite">
            <span className="success-icon" aria-hidden="true">✓</span>
            <h2>Validation Passed!</h2>
            <p>
              Signed in as <strong>{formData.email}</strong>. Authentication system ready.
            </p>
            <Link href="/" className="button button-primary w-full inline-flex-center">
              Return to Homepage →
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <Input
              id="email"
              type="email"
              label="Email address"
              placeholder="e.g. parent@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
              autoComplete="email"
            />

            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              required
              autoComplete="current-password"
            />

            <div className="forgot-password-wrap">
              <a
                href="#forgot-password"
                className="auth-link font-normal text-sm"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Password recovery feature will be available in future releases.");
                }}
              >
                Forgot Password?
              </a>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full">
              Log In
            </Button>
          </form>
        )}

        <div className="auth-footer">
          <p>
            Do not have an account?{" "}
            <Link href="/register" className="auth-link">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
