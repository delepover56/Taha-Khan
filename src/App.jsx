import { LazyMotion } from "motion/react";
import AppPreloader from "@/components/AppPreloader";
import Background from "@/components/background";
import ContentProtection from "@/components/ContentProtection";
import CustomCursor from "@/components/CustomCursor";
import RouteSEO from "@/components/RouteSEO";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MobileMenu from "@/components/layout/MobileMenu";
import MyInfo from "@/components/layout/MyInfo";
import PageTransition from "@/components/layout/PageTransition";
import Spotlight from "@/components/spotlight/Spotlight";

// Nothing on the first screen needs Motion's engine, so it waits until the page has loaded.
const pageLoaded = new Promise((resolve) => {
  if (document.readyState === "complete") resolve();
  else window.addEventListener("load", resolve, { once: true });
});

const loadMotion = () =>
  pageLoaded.then(() => import("@/lib/motionFeatures")).then((module) => module.default);

const App = () => (
  <LazyMotion features={loadMotion}>
    <RouteSEO />
    <ContentProtection />
    <CustomCursor />
    <a href="#route-outlet" className="skip-link">
      Skip to main content
    </a>
    <Background />
    <Spotlight />
    <AppPreloader />
    <div className="relative mx-auto min-h-dvh w-full max-w-[1360px] px-4 pt-4 md:px-6 lg:px-8 2xl:max-w-[1600px]">
      <Header />
      <main
        id="main-content"
        className="flex flex-col gap-4 md:gap-6 lg:mt-5 lg:flex-row lg:items-start"
      >
        <MyInfo />
        <PageTransition />
      </main>
      <Footer />
    </div>
    <MobileMenu />
  </LazyMotion>
);

export default App;
