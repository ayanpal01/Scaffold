"use client";

import { useMemo, useState } from "react";

type Mode = "login" | "register";
type Status = "idle" | "loading" | "success" | "error";

const iconAnimation =
  "https://assets6.lottiefiles.com/packages/lf20_ysrn2iwp.json";

type AuthPanelProps = {
  initialMode?: Mode;
  showToggle?: boolean;
};

export default function AuthPanel({
  initialMode = "login",
  showToggle = true,
}: AuthPanelProps) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [form, setForm] = useState({
    email: "",
    password: "",
    username: "",
    name: "",
  });

  const isRegister = mode === "register";
  const title = isRegister ? "Join Scaffold" : "Welcome back";
  const subtitle = isRegister
    ? "Create your dev handle and start shipping updates in real time."
    : "Log in to catch the latest builds, threads, and hot takes.";

  const buttonLabel = isRegister ? "Create account" : "Sign in";
  const payload = useMemo(() => {
    const base = { email: form.email, password: form.password };
    return isRegister
      ? { ...base, username: form.username, name: form.name || undefined }
      : base;
  }, [form, isRegister]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus("error");
        setMessage(data?.error || "Something went wrong. Try again.");
        return;
      }

      setStatus("success");
      setMessage(
        isRegister
          ? "Account created. You can log in now."
          : "Login successful. You are in."
      );
      setForm((current) => ({ ...current, password: "" }));
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <section
      id="auth"
      className="rounded-3xl border border-black/10 bg-white/80 p-8 shadow-xl backdrop-blur"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{title}</h2>
          <p className="text-sm text-black/60">{subtitle}</p>
        </div>
        {showToggle && (
          <div className="flex gap-2 rounded-full border border-black/10 bg-white/70 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded-full px-3 py-1 transition-colors ${
                mode === "login"
                  ? "bg-black text-white"
                  : "text-black/60 hover:text-black"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`rounded-full px-3 py-1 transition-colors ${
                mode === "register"
                  ? "bg-black text-white"
                  : "text-black/60 hover:text-black"
              }`}
            >
              Register
            </button>
          </div>
        )}
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {isRegister && (
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium text-black/70">
              Name
              <input
                type="text"
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm focus:border-black/40 focus:outline-none"
                placeholder="Optional"
              />
            </label>
            <label className="text-sm font-medium text-black/70">
              Username
              <input
                type="text"
                value={form.username}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    username: event.target.value,
                  }))
                }
                className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm focus:border-black/40 focus:outline-none"
                placeholder="devname"
                required
              />
            </label>
          </div>
        )}

        <label className="text-sm font-medium text-black/70">
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm focus:border-black/40 focus:outline-none"
            placeholder="you@scaffold.dev"
            required
          />
        </label>

        <label className="text-sm font-medium text-black/70">
          Password
          <input
            type="password"
            value={form.password}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                password: event.target.value,
              }))
            }
            className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm focus:border-black/40 focus:outline-none"
            placeholder="Minimum 8 characters"
            required
          />
        </label>

        <button
          type="submit"
          disabled={status === "loading"}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-black/90 disabled:cursor-not-allowed disabled:bg-black/70"
        >
          <span>{status === "loading" ? "Working..." : buttonLabel}</span>
          <span className="flex h-8 w-8 items-center justify-center">
            <lottie-player
              src={iconAnimation}
              background="transparent"
              speed="1"
              style={{ width: "28px", height: "28px" }}
              loop
              autoplay
            />
          </span>
        </button>

        {status !== "idle" && (
          <div
            className={`rounded-2xl px-4 py-3 text-sm font-medium ${
              status === "success"
                ? "bg-emerald-50 text-emerald-700"
                : status === "error"
                ? "bg-rose-50 text-rose-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {message || "Working on it."}
          </div>
        )}
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-black/60">
        <span>
          By continuing, you agree to keep the feed respectful and
          constructive.
        </span>
        {showToggle ? null : isRegister ? (
          <a className="text-black/80 hover:text-black" href="/login">
            Already have an account? Sign in
          </a>
        ) : (
          <a className="text-black/80 hover:text-black" href="/register">
            New here? Create an account
          </a>
        )}
      </div>
    </section>
  );
}
