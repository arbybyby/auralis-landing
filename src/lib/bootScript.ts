import { DEVICE_TIER, STATIC_PLANET } from "@/lib/constants";

/**
 * Runs at the top of the page while the HTML is parsed, before first paint. A device that cannot
 * run the scene shows the static planet at once, and the planet's picture, the largest thing on
 * screen, starts loading straight away rather than once the styles are applied.
 *
 * The first load of a session has no stored tier yet, so the script repeats the cheap GPU check of
 * lib/deviceTier.ts: WebGL2 on a real GPU, handing the test context straight back, as browsers
 * allow only a few. The app measures the rest once it runs.
 */
export const BOOT_SCRIPT = `(function () {
  var tier = null;
  try {
    tier = sessionStorage.getItem("${DEVICE_TIER.storageKey}");
  } catch (error) {}
  if (!tier) {
    try {
      var gl = document
        .createElement("canvas")
        .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      var info = gl && gl.getExtension("WEBGL_debug_renderer_info");
      var renderer = gl
        ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
        : "";
      var lose = gl && gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
      if (!gl || ${DEVICE_TIER.softwareRenderers}.test(renderer)) tier = "none";
    } catch (error) {
      tier = "none";
    }
    if (tier === "none") {
      try {
        sessionStorage.setItem("${DEVICE_TIER.storageKey}", tier);
      } catch (error) {}
    }
  }
  if (tier !== "none") return;
  document.documentElement.classList.add("${STATIC_PLANET.className}");
  var poster = document.createElement("link");
  poster.rel = "preload";
  poster.as = "image";
  poster.href = "${STATIC_PLANET.poster}";
  poster.fetchPriority = "high";
  document.head.appendChild(poster);
})();`;
