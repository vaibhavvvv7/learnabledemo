"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  const handleLogout = async () => {
    await logout();
    router.replace("/");
  };

  if (isLoading) {
    return (
      <div className="dashboard-loading container" role="status" aria-live="polite">
        <p className="loading-text">⌛ Checking authentication session...</p>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const displayName =
    user.firstName || user.lastName
      ? `${user.firstName} ${user.lastName}`.trim()
      : user.email;

  return (
    <div className="dashboard-page container">
      {/* Top Header */}
      <header className="dashboard-header">
        <div>
          <span className="auth-badge" aria-hidden="true">✦</span>
          <h1>Welcome, {displayName}!</h1>
          <p className="dashboard-subtext">
            Parent Account Portal &bull; Signed in as <strong>{user.email}</strong>
          </p>
        </div>
        <div className="dashboard-actions">
          <Button variant="secondary" onClick={handleLogout} aria-label="Log out of parent account">
            Log out
          </Button>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <div className="dashboard-grid">
        {/* Left Column: Children & Learning Progress Placeholders */}
        <div className="dashboard-main-col">
          {/* Children / Student Profiles Placeholder */}
          <section className="dashboard-card" aria-labelledby="children-section-title">
            <div className="card-header">
              <h2 id="children-section-title">Children &amp; Student Profiles</h2>
              <span className="badge badge-mint">Placeholder</span>
            </div>
            <p className="card-description">
              Manage your children&apos;s learning profiles, visual/auditory preferences, and individual needs.
            </p>
            <div className="placeholder-box">
              <span className="placeholder-icon" aria-hidden="true">🧒</span>
              <h3>No student profiles configured yet</h3>
              <p>Student profile creation and custom learning preferences will be available in future releases.</p>
            </div>
          </section>

          {/* Learning Progress Overview Placeholder */}
          <section className="dashboard-card" aria-labelledby="progress-section-title">
            <div className="card-header">
              <h2 id="progress-section-title">Learning Progress &amp; Activity</h2>
              <span className="badge badge-lavender">Placeholder</span>
            </div>
            <p className="card-description">
              Track completed activities, time spent, and milestone achievements for your learners.
            </p>
            <div className="placeholder-box">
              <span className="placeholder-icon" aria-hidden="true">📊</span>
              <h3>No progress data recorded yet</h3>
              <p>Learning progress metrics will populate automatically as your children complete lessons.</p>
            </div>
          </section>
        </div>

        {/* Right Column: Account & Navigation Links */}
        <aside className="dashboard-side-col">
          <div className="dashboard-card">
            <h2>Account Overview</h2>
            <div className="account-details">
              <div className="detail-item">
                <span className="detail-label">Parent Name</span>
                <strong>{user.firstName} {user.lastName}</strong>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email Address</span>
                <strong>{user.email}</strong>
              </div>
              <div className="detail-item">
                <span className="detail-label">Session Status</span>
                <strong className="status-active">Active (Authenticated)</strong>
              </div>
            </div>
          </div>

          <div className="dashboard-card promo-card">
            <h3>LearnAble Mission</h3>
            <p>Empowering every child to learn their way with thoughtful accessibility and personal rhythms.</p>
            <Link href="/" className="auth-link font-bold">
              Return to Homepage →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
