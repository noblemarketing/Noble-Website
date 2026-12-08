import Link from "next/link";

export function StubPage({
  title,
  body,
  children,
}: {
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="eyebrow">Pine Hill Building Co.</p>
      <h1 className="mt-3 font-serif text-4xl text-primary sm:text-5xl">{title}</h1>
      {body ? <p className="mt-6 max-w-2xl text-lg text-foreground-muted">{body}</p> : null}
      {children}
      <p className="mt-10 text-sm text-foreground-muted">
        This page is a stub while the homepage is in review.{" "}
        <Link href="/" className="link font-semibold">
          Back to home
        </Link>
      </p>
    </div>
  );
}
