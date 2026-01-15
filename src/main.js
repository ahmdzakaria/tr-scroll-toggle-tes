/**
 * App bootstrap
 * ---------------------------------------------------------
 * Notes:
 * - This project uses GSAP + ScrollTrigger for pinned / scroll-bound animations.
 * - BONUS: Lenis is used to provide smooth scrolling sensation.
 *   We sync Lenis with ScrollTrigger via ScrollTrigger.update() and GSAP ticker.
 */

import Vue from "vue";
import App from "./App.vue";
import "@/assets/styles/main.scss";

// Bonus: Lenis smooth scroll + GSAP ScrollTrigger sync
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.1,
  smoothWheel: true,
  smoothTouch: false,
  wheelMultiplier: 0.9,
});

// expose for components (ScrollTo integration)
window.__lenis = lenis;

// Keep ScrollTrigger in sync with Lenis
lenis.on("scroll", () => ScrollTrigger.update());
gsap.ticker.add((time) => {
  // GSAP ticker time is seconds, Lenis expects milliseconds
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Expose instance to components
Vue.prototype.$lenis = lenis;

Vue.config.productionTip = false;

new Vue({
  render: (h) => h(App),
}).$mount("#app");
