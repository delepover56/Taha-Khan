import { useEffect } from "react";
import { useRouteError } from "react-router";
import { useAppLoader } from "@/context/loaderContext";

const PageError = () => {
  const error = useRouteError();
  const { markRouteReady } = useAppLoader();

  useEffect(() => {
    console.error(error);
  }, [error]);

  // Otherwise the loading screen would stay on top of this message.
  useEffect(() => {
    markRouteReady();
  }, [markRouteReady]);

  return (
    <section
      role="alert"
      className="grid min-h-[70svh] place-content-center justify-items-center px-4 text-center"
    >
      <h1 className="title-xl">This page did not load</h1>
      <p className="copy mt-3 max-w-[30rem] text-ink">
        Check your connection and try again. If it keeps happening, please come back in a few
        minutes.
      </p>
      <button type="button" onClick={() => window.location.reload()} className="btn btn-solid mt-6">
        Try Again
      </button>
    </section>
  );
};

export default PageError;
