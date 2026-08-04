export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center bg-background px-4 py-16 text-foreground sm:px-6">
      <section
        aria-labelledby="playground-title"
        className="w-full max-w-3xl rounded-lg border border-l-4 border-border border-l-accent bg-surface p-6 shadow-sm sm:p-8"
      >
        <h1
          id="playground-title"
          className="text-heading-1 font-semibold tracking-tight text-primary"
        >
          BhaktiAstro Playground
        </h1>
        <p className="mt-3 text-body text-muted-foreground">
          Visual development environment for{" "}
          <code className="font-mono text-foreground">BhaktiAstro Engine</code>
        </p>
      </section>
    </main>
  );
}
