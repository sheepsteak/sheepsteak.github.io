import { Link } from "react-router";

export function meta() {
  return [{ title: "Chris Shepherd - Page not found" }];
}

export default function NotFound() {
  return (
    <main className="mx-auto min-h-[50vh] max-w-6xl px-4 py-16 md:px-8">
      <h1 className="text-5xl font-black">Page not found</h1>
      <p className="mt-8 text-lg">
        This page does not exist. Return to the{" "}
        <Link className="font-bold underline" to="/">
          home page
        </Link>
        .
      </p>
    </main>
  );
}
