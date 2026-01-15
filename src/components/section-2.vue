<template>
  <!--
    SECTION 2 (Zoom / Reveal) - FINAL
    --------------------------------
    Requirement from the reference video:
    - No background layer.
    - Step 1: image appears from "not visible" -> tiny -> grows big.
    - Step 2: reset (hidden + tiny) -> grows big with image 2.
    - Step 3: reset (hidden + tiny) -> grows big with image 3.
    - Text "plan / design / build" MUST be visible (no swipe), switching per step.
    - Counter "1—3" sits right above the big word.
    - Pinned section + scroll-bound (scrub) so reverse scroll works naturally.
  -->
  <section class="s2" id="sec-2" ref="section">
    <div class="pin" ref="pin">
      <!-- Zoom / reveal box -->
      <div class="reveal" ref="reveal" aria-hidden="true">
        <img
          v-for="(src, i) in images"
          :key="i"
          :src="src"
          class="img"
          :class="{ on: i === active }"
          alt=""
          loading="lazy"
        />
      </div>

      <!-- Counter above the word -->
      <div class="counter">{{ active + 1 }}—{{ images.length }}</div>

      <!-- Big word (static, switches per step) -->
      <div class="word">{{ words[active] }}</div>

      <!-- CTA -->
      <button class="learn" type="button" @click="goThankYou">Learn More</button>
    </div>
  </section>
</template>

<script>
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default {
  name: "SectionTwo",
  data() {
    return {
      // Active step: 0(plan), 1(design), 2(build)
      active: 0,

      // The words shown in the middle
      words: ["plan", "design", "build"],

      // Images used for each step (place your real assets here)
      images: [
        require("@/assets/images/wendy-1080.jpg"),
        require("@/assets/images/walls-1080.jpg"),
        require("@/assets/images/cotton-1080.jpg"),
      ],

      // Keep references for cleanup
      st: null,
    };
  },

  methods: {
    /**
     * Switch active step. The template uses :class to show the right <img>.
     * We keep it simple to avoid "swipe" issues and ensure the word always appears.
     */
    setActive(i) {
      if (i === this.active) return;
      this.active = i;
    },

    /**
     * Scroll to the "Thank you" section (etc.vue).
     * Keeping native smooth scroll for maximum stability.
     */
    goThankYou() {
      const el = document.getElementById("sec-3");
      if (!el) return;
      window.scrollTo({ top: el.offsetTop - 76, behavior: "smooth" });
    },
  },

  mounted() {
    this.$nextTick(() => {
      const section = this.$refs.section;
      const pin = this.$refs.pin;
      const reveal = this.$refs.reveal;

      // --- TUNABLE SIZES ---
      // "seuprit" start size (very tiny)
      const SMALL_W = "6vw";
      const SMALL_H = "8vh";

      // Large end size
      const LARGE_W = "86vw";
      const LARGE_H = "78vh";

      // Start hidden (not visible at all)
      gsap.set(reveal, { autoAlpha: 0, width: SMALL_W, height: SMALL_H });

      /**
       * Timeline is split into 3 segments.
       * Each segment:
       *  1) setActive(step)
       *  2) reset reveal to hidden + tiny
       *  3) quickly show (autoAlpha=1)
       *  4) animate size tiny -> large (zoom/reveal)
       */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top+=76",
          end: "+=2600",
          pin,
          scrub: true,
          anticipatePin: 1,
        },
      });

      const doStep = (idx) => {
        // Set which word + which image is active
        tl.call(() => this.setActive(idx));

        // Reset: hidden + tiny (so it feels like "not there")
        tl.set(reveal, { autoAlpha: 0, width: SMALL_W, height: SMALL_H });

        // Appear instantly
        tl.to(reveal, { autoAlpha: 1, duration: 0.06, ease: "none" });

        // Zoom tiny -> big
        tl.to(reveal, { width: LARGE_W, height: LARGE_H, duration: 1, ease: "none" });

        // Small hold so user can "see" the big state
        tl.to({}, { duration: 0.25 });
      };

      doStep(0);
      doStep(1);
      doStep(2);

      this.st = tl.scrollTrigger;
    });
  },

  beforeDestroy() {
    // Cleanup ScrollTrigger instance to prevent leaks when navigating.
    if (this.st) this.st.kill();
  },
};
</script>

<style scoped lang="scss">
.s2 {
  background: #070a08;
}

.pin {
  height: calc(100vh - 76px);
  position: relative;
  overflow: hidden;
}

/* Reveal box (only thing that zooms) */
.reveal {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
  will-change: width, height, opacity;
}

/* Images stack inside reveal */
.img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.img.on { opacity: 1; }

/* Counter above the word */
.counter {
  position: absolute;
  left: 50%;
  top: 18%;
  transform: translateX(-50%);
  color: #b7ff3a;
  letter-spacing: 0.08em;
  font-size: 16px;
  font-family: var(--sans);
  font-weight: 500;
}

/* Big word (no swipe, always visible) */
.word {
  position: absolute;
  left: 50%;
  top: 26%;
  transform: translateX(-50%);
  font-size: clamp(96px, 12vw, 240px);
  font-style: italic;
  color: #b7ff3a;
  line-height: 1;
  text-align: center;
  text-transform: lowercase;
  font-family: var(--sans);
  font-weight: 600;
}

/* CTA button */
.learn {
  position: absolute;
  left: 50%;
  top: 62%;
  transform: translateX(-50%);
  border: 1px solid rgba(183, 255, 58, 0.55);
  color: #b7ff3a;
  background: transparent;
  padding: 12px 22px;
  border-radius: 999px;
  font-family: var(--sans);
  cursor: pointer;
}

@media (max-width: 600px) {
  .counter { top: 16%; font-size: 14px; }
  .word { top: 24%; }
  .learn { top: 70%; padding: 10px 18px; }
  .reveal { border-radius: 20px; }
}
</style>
