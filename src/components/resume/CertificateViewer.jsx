import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import * as m from "motion/react-m";
import "./certificateViewer.css";

const MAX_ZOOM = 5;
const STEP = 1.5;
const TAP_ZOOM = 2.5;
const LENS_POWER = 1.7;
const LENS_STEP = 24;
const LENS_ARROWS = {
  ArrowLeft: [-LENS_STEP, 0],
  ArrowRight: [LENS_STEP, 0],
  ArrowUp: [0, -LENS_STEP],
  ArrowDown: [0, LENS_STEP],
};

const clampZoom = (value) => Math.min(MAX_ZOOM, Math.max(1, value));
const hasMouse = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const centerOf = (element) => {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};
const spread = ([a, b]) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

const Icon = ({ d }) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none">
    <path d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Shows a certificate inside the page. It is painted as a background, not an <img>, so browsers
// offer no "save image" on right click or on a long press.
const CertificateViewer = ({ title, image, onClose }) => {
  const closeRef = useRef(null);
  const stageRef = useRef(null);
  const sheetRef = useRef(null);
  const lensRef = useRef(null);
  const anchorRef = useRef(null);
  const lensAtRef = useRef(null);
  const dragRef = useRef(null);
  const pinchRef = useRef(null);

  const [fit, setFit] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState(1);
  const [isLensOn, setIsLensOn] = useState(hasMouse);
  const [status, setStatus] = useState("loading");

  // The certificate popup underneath is out of reach while this one is open.
  useLayoutEffect(() => {
    const trigger = document.activeElement;
    const below = trigger?.closest(".dialog");
    if (below) below.inert = true;
    closeRef.current.focus({ preventScroll: true });

    return () => {
      if (below) below.inert = false;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const loader = new Image();
    loader.onload = () => setStatus("ready");
    loader.onerror = () => setStatus("error");
    loader.src = image.src;

    return () => {
      loader.onload = null;
      loader.onerror = null;
    };
  }, [image.src]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const measure = () => {
      const scale = Math.min(stage.offsetWidth / image.width, stage.offsetHeight / image.height);
      setFit({ width: image.width * scale, height: image.height * scale });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    measure();
    return () => observer.disconnect();
  }, [image.height, image.width]);

  const hideLens = () => {
    lensRef.current?.removeAttribute("data-on");
  };

  // Written straight to the element, so following the pointer never renders React.
  const drawLens = (point, isTouch = false) => {
    const lens = lensRef.current;
    if (!lens) return;

    const sheet = sheetRef.current.getBoundingClientRect();
    const stage = stageRef.current.getBoundingClientRect();
    const x = point.x - sheet.left;
    const y = point.y - sheet.top;
    const isInside =
      x >= 0 && y >= 0 && x <= sheet.width && y <= sheet.height &&
      point.x >= stage.left && point.x <= stage.right && point.y >= stage.top && point.y <= stage.bottom;

    if (!isInside) {
      hideLens();
      return;
    }

    lensAtRef.current = { ...point, isTouch };
    const half = lens.clientWidth / 2;
    // On touch the lens sits above the finger, or below it near the top of the screen.
    let top = point.y - half;
    if (isTouch) top = point.y - half * 2 - 28 < 8 ? point.y + 44 : point.y - half * 2 - 28;

    lens.style.translate = `${point.x - half}px ${top}px`;
    lens.style.backgroundSize = `${sheet.width * LENS_POWER}px ${sheet.height * LENS_POWER}px`;
    lens.style.backgroundPosition = `${half - x * LENS_POWER}px ${half - y * LENS_POWER}px`;
    lens.setAttribute("data-on", "");
  };

  // Zooms around a point, so whatever is under the pointer stays under it.
  const zoomTo = (value, point) => {
    const next = clampZoom(value);
    if (next === zoom) return;

    const at = point ?? centerOf(stageRef.current);
    const sheet = sheetRef.current.getBoundingClientRect();
    anchorRef.current = {
      ...at,
      left: (at.x - sheet.left) / sheet.width,
      top: (at.y - sheet.top) / sheet.height,
    };
    setZoom(next);
  };

  const refreshLens = () => {
    const isShown = lensRef.current?.hasAttribute("data-on");
    if (isShown && lensAtRef.current) drawLens(lensAtRef.current, lensAtRef.current.isTouch);
  };
  const redrawLens = useEffectEvent(() => refreshLens());

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (anchor) {
      const sheet = sheetRef.current.getBoundingClientRect();
      stageRef.current.scrollLeft += sheet.left + anchor.left * sheet.width - anchor.x;
      stageRef.current.scrollTop += sheet.top + anchor.top * sheet.height - anchor.y;
      anchorRef.current = null;
    }
    redrawLens();
  }, [zoom, fit]);

  const showLensInCenter = useEffectEvent(() => drawLens(centerOf(stageRef.current)));
  const wasToggledRef = useRef(false);
  useLayoutEffect(() => {
    if (isLensOn && wasToggledRef.current) showLensInCenter();
  }, [isLensOn]);

  const toggleLens = () => {
    wasToggledRef.current = true;
    setIsLensOn(!isLensOn);
  };

  const handleWheel = useEffectEvent((event) => {
    event.preventDefault();
    zoomTo(zoom * Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.0018)), {
      x: event.clientX,
      y: event.clientY,
    });
  });
  const handleTouchStart = useEffectEvent((event) => {
    if (event.touches.length !== 2) return;
    pinchRef.current = { distance: spread(event.touches), zoom };
    hideLens();
  });
  const handleTouchMove = useEffectEvent((event) => {
    const pinch = pinchRef.current;
    if (!pinch || event.touches.length !== 2) return;
    if (event.cancelable) event.preventDefault();
    const [a, b] = event.touches;
    zoomTo(pinch.zoom * (spread(event.touches) / pinch.distance), {
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2,
    });
  });
  const handleTouchEnd = useEffectEvent((event) => {
    if (event.touches.length < 2) pinchRef.current = null;
  });

  // React adds these as passive listeners, which cannot stop the page from zooming too.
  useEffect(() => {
    const stage = stageRef.current;
    const wheel = (event) => handleWheel(event);
    const start = (event) => handleTouchStart(event);
    const move = (event) => handleTouchMove(event);
    const end = (event) => handleTouchEnd(event);

    stage.addEventListener("wheel", wheel, { passive: false });
    stage.addEventListener("touchstart", start, { passive: true });
    stage.addEventListener("touchmove", move, { passive: false });
    stage.addEventListener("touchend", end);
    stage.addEventListener("touchcancel", end);

    return () => {
      stage.removeEventListener("wheel", wheel);
      stage.removeEventListener("touchstart", start);
      stage.removeEventListener("touchmove", move);
      stage.removeEventListener("touchend", end);
      stage.removeEventListener("touchcancel", end);
    };
  }, []);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    if (event.pointerType !== "mouse") {
      if (isLensOn && event.isPrimary) drawLens({ x: event.clientX, y: event.clientY }, true);
      return;
    }
    if (zoom === 1) return;

    const stage = stageRef.current;
    stage.setPointerCapture(event.pointerId);
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      left: stage.scrollLeft,
      top: stage.scrollTop,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (drag) {
      hideLens();
      stageRef.current.scrollLeft = drag.left + drag.x - event.clientX;
      stageRef.current.scrollTop = drag.top + drag.y - event.clientY;
      return;
    }
    if (!isLensOn || pinchRef.current || !event.isPrimary) return;
    drawLens({ x: event.clientX, y: event.clientY }, event.pointerType !== "mouse");
  };

  const handlePointerUp = (event) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    if (isLensOn) drawLens({ x: event.clientX, y: event.clientY });
  };

  // Lets the keyboard stay inside the viewer, and keeps Escape from closing the popup below too.
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key === "+" || event.key === "=") zoomTo(zoom * STEP);
    else if (event.key === "-") zoomTo(zoom / STEP);
    else if (event.key === "0") zoomTo(1);
    else if (isLensOn && event.target === stageRef.current && LENS_ARROWS[event.key]) {
      const at = lensAtRef.current ?? centerOf(stageRef.current);
      const [x, y] = LENS_ARROWS[event.key];
      event.preventDefault();
      drawLens({ x: at.x + x, y: at.y + y });
    }
  };

  const isZoomed = zoom > 1;
  const painted = { backgroundImage: status === "ready" ? `url("${image.src}")` : undefined };

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-viewer-title"
      className="viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onKeyDown={handleKeyDown}
      onContextMenu={(event) => event.preventDefault()}
    >
      <div aria-hidden="true" className="viewer__shade" onClick={onClose} />

      <div className="viewer__panel">
        <h2 id="certificate-viewer-title" className="title-md viewer__title">
          {title}
        </h2>

        <div
          ref={stageRef}
          role="group"
          tabIndex={0}
          aria-label="Certificate. Use plus and minus to zoom, and the arrow keys to look around."
          data-lens={isLensOn ? "" : undefined}
          data-zoomed={isZoomed ? "" : undefined}
          data-cursor={isLensOn ? "none" : undefined}
          className="viewer__stage"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={(event) => event.pointerType === "mouse" && hideLens()}
          onScroll={refreshLens}
          onDoubleClick={(event) =>
            zoomTo(isZoomed ? 1 : TAP_ZOOM, { x: event.clientX, y: event.clientY })
          }
        >
          <div
            ref={sheetRef}
            role="img"
            aria-label={image.alt}
            className="viewer__sheet"
            style={{ width: fit.width * zoom, height: fit.height * zoom, ...painted }}
          />
        </div>

        {status === "ready" ? null : (
          <p role="status" className="viewer__status copy">
            {status === "error"
              ? "The certificate could not be loaded. Please close this and try again."
              : "Loading certificate"}
          </p>
        )}

        <div role="toolbar" aria-label="Certificate tools" className="viewer__tools">
          <button
            type="button"
            aria-label="Zoom out"
            aria-disabled={!isZoomed}
            onClick={() => zoomTo(zoom / STEP)}
            className="viewer__tool"
          >
            <Icon d="M4 10h12" />
          </button>
          <output aria-live="polite" aria-label="Zoom level" className="viewer__level">
            {Math.round(zoom * 100)}%
          </output>
          <button
            type="button"
            aria-label="Zoom in"
            aria-disabled={zoom === MAX_ZOOM}
            onClick={() => zoomTo(zoom * STEP)}
            className="viewer__tool"
          >
            <Icon d="M4 10h12M10 4v12" />
          </button>
          <button
            type="button"
            onClick={() => zoomTo(isZoomed ? 1 : MAX_ZOOM)}
            className="viewer__tool viewer__tool--text"
          >
            {isZoomed ? "Fit" : "Full zoom"}
          </button>
          <button
            type="button"
            aria-label="Magnifier"
            aria-pressed={isLensOn}
            onClick={toggleLens}
            className="viewer__tool viewer__tool--text"
          >
            <Icon d="M13.2 13.2 17 17M8.5 14.5a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
            <span className="hidden min-[480px]:inline">Magnifier</span>
          </button>
        </div>

        <button
          ref={closeRef}
          type="button"
          aria-label="Close certificate"
          onClick={onClose}
          className="dialog__close"
        >
          <Icon d="m5 5 10 10M15 5 5 15" />
        </button>
      </div>

      {isLensOn && status === "ready" ? (
        <div ref={lensRef} aria-hidden="true" className="viewer__lens" style={painted} />
      ) : null}
    </m.div>
  );
};

export default CertificateViewer;
