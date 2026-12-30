import { Suspense, lazy } from "react";
import { Navigate, createBrowserRouter } from "react-router";
import App from "@/App";

const About = lazy(() => import("@/pages/About"));
const Resume = lazy(() => import("@/pages/Resume"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

// Holds the page open while its code arrives, so the footer does not jump.
const PageFallback = <div className="min-h-svh" />;

const withFallback = (element) => <Suspense fallback={PageFallback}>{element}</Suspense>;

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: "/", element: withFallback(<About />) },
      { path: "/about", element: <Navigate to="/" replace /> },
      { path: "/resume", element: withFallback(<Resume />) },
      { path: "/portfolio", element: withFallback(<Portfolio />) },
      { path: "/projects", element: <Navigate to="/portfolio" replace /> },
      { path: "/contact", element: withFallback(<Contact />) },
    ],
  },
  { path: "/404", element: withFallback(<NotFound />) },
  { path: "*", element: withFallback(<NotFound />) },
]);
