import { Suspense, lazy } from "react";
import { Navigate, createBrowserRouter } from "react-router";
import App from "@/App";
import { loadPage } from "@/lib/loadPage";
import PageError from "@/pages/PageError";

const About = lazy(loadPage(() => import("@/pages/About")));
const Resume = lazy(loadPage(() => import("@/pages/Resume")));
const Portfolio = lazy(loadPage(() => import("@/pages/Portfolio")));
const Contact = lazy(loadPage(() => import("@/pages/Contact")));
const NotFound = lazy(loadPage(() => import("@/pages/NotFound")));

// Holds the page open while its code arrives, so the footer does not jump.
const PageFallback = <div className="min-h-svh" />;

const withFallback = (element) => <Suspense fallback={PageFallback}>{element}</Suspense>;

export const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <PageError />,
    children: [
      {
        // Inside the layout, so the menu still works when a page fails.
        errorElement: <PageError />,
        children: [
          { path: "/", element: withFallback(<About />) },
          { path: "/about", element: <Navigate to="/" replace /> },
          { path: "/resume", element: withFallback(<Resume />) },
          { path: "/portfolio", element: withFallback(<Portfolio />) },
          { path: "/projects", element: <Navigate to="/portfolio" replace /> },
          { path: "/contact", element: withFallback(<Contact />) },
        ],
      },
    ],
  },
  { path: "/404", element: withFallback(<NotFound />), errorElement: <PageError /> },
  { path: "*", element: withFallback(<NotFound />), errorElement: <PageError /> },
]);
