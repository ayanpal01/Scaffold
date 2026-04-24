const heroAnimation =
  "https://assets7.lottiefiles.com/packages/lf20_jcikwtux.json";
const iconAnimation =
  "https://assets6.lottiefiles.com/packages/lf20_ysrn2iwp.json";

export default function LandingSection() {
  return (
    <section className="flex flex-col gap-8">
      <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium shadow-sm">
        <span className="flex h-8 w-8 items-center justify-center">
          <lottie-player
            src={iconAnimation}
            background="transparent"
            speed="1"
            style={{ width: "32px", height: "32px" }}
            loop
            autoplay
          />
        </span>
        Live dev signals, not noise.
      </div>

      <div className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Scaffold is your real-time developer social platform.
        </h1>
        <p className="max-w-xl text-lg text-black/70">
          Share quick ship updates, follow the builders you respect, and keep
          momentum with a clean, focused feed.
        </p>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white/70 p-6 shadow-lg">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1">
            <h2 className="text-lg font-semibold">Signal-rich timelines</h2>
            <p className="text-sm text-black/60">
              Curated threads, product launches, and dev wins in one place.
            </p>
          </div>
          <div className="flex h-28 w-28 items-center justify-center">
            <lottie-player
              src={heroAnimation}
              background="transparent"
              speed="1"
              style={{ width: "120px", height: "120px" }}
              loop
              autoplay
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {["Live build drops", "Founder notes", "Hack week wins"].map(
          (label) => (
            <div
              key={label}
              className="rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-medium"
            >
              {label}
            </div>
          )
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <a
          href="/register"
          className="inline-flex items-center justify-center rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-black/90"
        >
          Create account
        </a>
        <a
          href="/login"
          className="inline-flex items-center justify-center rounded-2xl border border-black/15 bg-white/70 px-5 py-3 text-sm font-semibold text-black transition hover:border-black/30"
        >
          Sign in
        </a>
        <span className="text-sm text-black/60">
          Join the developer feed that feels human.
        </span>
      </div>
    </section>
  );
}
