import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-serif text-7xl italic text-brand-600">404</p>
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">This page has moved on</h1>
      <p className="mt-3 max-w-md text-justify hyphens-auto [text-align-last:center] text-muted">The page you’re looking for doesn’t exist. Let’s get you back on your journey.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to Home</ButtonLink>
        <ButtonLink href="/contact-us" variant="outline">Contact Us</ButtonLink>
      </div>
    </section>
  );
}
