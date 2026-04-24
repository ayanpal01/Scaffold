import Script from "next/script";
import AuthPanel from "@/components/auth/AuthPanel";

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f6f2ee] text-[#151515]">
      <Script
        src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
        strategy="afterInteractive"
      />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,176,96,0.45),transparent_60%)]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(52,141,255,0.35),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.1),rgba(255,255,255,0))]" />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-xl items-center px-6 py-12">
        <AuthPanel initialMode="register" showToggle={false} />
      </main>
    </div>
  );
}
