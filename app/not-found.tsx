import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-prose flex min-h-[55vh] flex-col items-center justify-center text-center font-mono">
      <p className="text-sm text-muted-foreground">
        <span className="text-accent">~$</span> cat {"$REQUEST_URI"}
      </p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight text-foreground">
        404
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        No such file or directory.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md border border-border px-4 py-2 text-sm text-foreground transition-all hover:border-accent hover:bg-accent/10 hover:text-accent active:scale-95"
      >
        cd ~
      </Link>
    </section>
  );
}
