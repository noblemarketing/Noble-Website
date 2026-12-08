import { reviews } from "@/lib/data";

export const metadata = { title: "Reviews" };

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-serif text-4xl">Reviews</h1>
      <p className="mt-3 text-sm text-foreground-muted">
        Quotes from the live Testimonials page. Not confirmed as Google reviews.
      </p>
      <ul className="mt-10 space-y-10">
        {reviews.map((review) => (
          <li key={review.attribution}>
            <blockquote className="font-serif text-xl leading-relaxed">“{review.quote}”</blockquote>
            <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-foreground-muted">
              {review.attribution}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
