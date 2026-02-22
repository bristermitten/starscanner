import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { Route } from "./+types/root";
import "./app.css";
import { StarBackground } from "~/components/StarBackground";

const queryClient = new QueryClient();

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen">
        <StarBackground>{children}</StarBackground>
        <ScrollRestoration />
        <Scripts />
        <div className="mx-auto mt-auto bottom-5 ml-[2.5dvw] w-[95dvw] border-white border rounded-xl mb-5 bg-black/10 backdrop-blur-sm py-2 px-5">
          <p>
            Shooting Star by HA TAE WOONG from{" "}
            <a
              href="https://thenounproject.com/browse/icons/term/shooting-star/"
              target="_blank"
              title="Shooting Star Icons"
              rel="noopener"
            >
              Noun Project
            </a>{" "}
            (CC BY 3.0)
          </p>
          <p>
            spaceship by Royyan Wijaya from{" "}
            <a
              href="https://thenounproject.com/browse/icons/term/spaceship/"
              target="_blank"
              title="spaceship Icons"
              rel="noopener"
            >
              Noun Project
            </a>{" "}
            (CC BY 3.0)
          </p>
        </div>
      </body>
    </html>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
