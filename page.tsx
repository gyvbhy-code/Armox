"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./login.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not sign in.");
        setLoading(false);
        return;
      }

      if (data.user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/rep");
      }
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.brandPane}>
        <div className={styles.crossMark} aria-hidden="true" />
        <div className={styles.brandCopy}>
          <p className={styles.brandEyebrow}>Representative Portal</p>
          <h1 className={styles.brandHeadline}>
            Track every pharmacy order, from request to delivery.
          </h1>
          <p className={styles.brandSub}>
            Sign in to log new pharmacy orders, monitor delivery status, and
            keep your territory organized in one place.
          </p>
        </div>
        <p className={styles.brandFoot}>Armox Switzerland &middot; Internal Use Only</p>
      </div>

      <div className={styles.formPane}>
        <div className={styles.formCard}>
          <div className={styles.mobileLogo}>
            <Image
              src="/logo/armox-logo-cropped.png"
              alt="Armox Switzerland"
              width={172}
              height={61}
              priority
            />
          </div>

          <h2 className={styles.formTitle}>Sign in</h2>
          <p className={styles.formHint}>Enter your credentials to access the portal.</p>

          {error && <div className={styles.errorBox}>{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="username">
                Username
              </label>
              <input
                id="username"
                className={styles.input}
                type="text"
                autoComplete="username"
                placeholder="e.g. j.hoffman"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className={styles.input}
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className={styles.submitButton} type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
