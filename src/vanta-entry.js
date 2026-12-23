import * as THREE from "three";

(() => {
  const scene = document.querySelector("[data-vanta-scene]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!scene || reducedMotion.matches || !window.WebGLRenderingContext) return;

  window.THREE = THREE;

  const panel = scene.parentElement;
  const readPanelColor = () => {
    try {
      const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      if (!context) return 0x10271e;
      context.fillStyle = getComputedStyle(panel).backgroundColor;
      context.fillRect(0, 0, 1, 1);
      const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
      return (red << 16) | (green << 8) | blue;
    } catch {
      return 0x10271e;
    }
  };

  void import("vanta/dist/vanta.waves.min.js")
    .then(() => {
      if (reducedMotion.matches || !window.VANTA?.WAVES) return;
      let effect;
      try {
        effect = window.VANTA.WAVES({
          el: scene,
          THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 180,
          minWidth: 180,
          color: 0x2e8463,
          backgroundColor: readPanelColor(),
          shininess: 20,
          waveHeight: 10,
          waveSpeed: 0.4,
          zoom: 0.95,
        });
      } catch {
        return;
      }

      const themeObserver = new MutationObserver(() => {
        effect?.setOptions({ backgroundColor: readPanelColor() });
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });

      const cleanup = () => {
        themeObserver.disconnect();
        effect?.destroy();
        effect = null;
        reducedMotion.removeEventListener?.("change", onMotionChange);
      };
      const onMotionChange = (event) => {
        if (event.matches) cleanup();
      };
      reducedMotion.addEventListener?.("change", onMotionChange);
      window.addEventListener("pagehide", cleanup, { once: true });
    })
    .catch(() => {
      // The timer panel keeps its CSS background if WebGL is unavailable.
    });
})();

