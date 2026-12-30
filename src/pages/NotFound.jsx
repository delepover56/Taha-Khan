import { Link } from "react-router";
import Background from "@/components/background";
import CustomCursor from "@/components/CustomCursor";
import RouteSEO from "@/components/RouteSEO";
import Spotlight from "@/components/spotlight/Spotlight";
import "./notFound.css";

const NotFound = () => (
  <>
    <RouteSEO path="/404" />
    <CustomCursor />
    <a href="#not-found-content" className="skip-link">
      Skip to page content
    </a>
    <Background />
    <Spotlight />
    <main id="not-found-content" tabIndex={-1} aria-labelledby="not-found-heading" className="lost lean">
      <div aria-hidden="true" className="lost__light" />
      <p aria-hidden="true" className="lost__code">
        {["4", "0", "4"].map((digit, index) => (
          <span key={index} className="lean-layer" style={{ "--depth": 12 + index * 12 }}>
            {digit}
          </span>
        ))}
      </p>
      <div className="lost__copy">
        <h1 id="not-found-heading" className="title-xl">
          Page Not Found
        </h1>
        <p className="copy mx-auto mt-3 max-w-[30rem] text-ink">
          This link may be broken, moved, or typed incorrectly. Head back home and keep exploring
          from a clean starting point.
        </p>
        <Link to="/" replace className="btn btn-solid mt-6">
          Back Home
        </Link>
      </div>
    </main>
  </>
);

export default NotFound;
