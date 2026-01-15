<template>
  <section class="s1" id="sec-1" ref="section">
    <div class="pin" ref="pin">
      <div class="wrap">
        <div class="left" ref="copy">
          <h2 class="title">{{ steps[activeStep].title }}</h2>
          <p class="desc">{{ steps[activeStep].desc }}</p>
        </div>

        <div class="right">
          <div class="media" ref="media">
            <img
              v-for="(src, i) in images"
              :key="i"
              class="img"
              :src="src"
              alt=""
              :ref="setImgRef"
            />
            <div class="shade"></div>

            <div class="icon" aria-hidden="true">
              <svg v-if="activeStep === 0" viewBox="0 0 64 64">
                <path d="M12 50V14h40v36H12zm6-6h28V20H18v24z" fill="none" stroke="currentColor" stroke-width="4"/>
                <path d="M22 38h12v-8H22v8z" fill="none" stroke="currentColor" stroke-width="4"/>
              </svg>
              <svg v-else-if="activeStep === 1" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="4"/>
                <path d="M12 32h40M32 12v40M18 22c8 6 20 6 28 0M18 42c8-6 20-6 28 0" fill="none" stroke="currentColor" stroke-width="4"/>
              </svg>
              <svg v-else viewBox="0 0 64 64">
                <path d="M22 18l-10 14 10 14" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42 18l10 14-10 14" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M32 14v36" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div class="counter">{{ activeStep + 1 }}/{{ steps.length }}</div>
    </div>
  </section>
</template>

<script>
/**
 * SECTION 1 (Scroll Toggle)
 * ---------------------------------------------------------
 * - This section is pinned while the user scrolls.
 * - Scroll progress is divided into 3 "steps": plan / design / build.
 * - When step changes:
 *     * left copy (title/desc) updates
 *     * right image/icon crossfades
 *     * header tabs update active underline
 * - IMPORTANT: Header tabs are meant to exist ONLY inside Section 1
 *   (they should not continue into Section 2 / Thank you).
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

import imgPlan from "@/assets/images/wendy-1080.jpg";
import imgDesign from "@/assets/images/walls-1080.jpg";
import imgBuild from "@/assets/images/cotton-1080.jpg";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default {
  name: "SectionOne",
  data() {
    return {
      activeStep: 0,
      steps: [
        {
          key: "plan",
          title: "The sitemap of\nthe experience",
          desc:
            "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea",
        },
        {
          key: "design",
          title: "Time to paint\nthe room walls",
          desc:
            "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.",
        },
        {
          key: "build",
          title: "Magic happens\nto build it out",
          desc:
            "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea",
        },
      ],
      images: [imgPlan, imgDesign, imgBuild],
      imgEls: [],
      scrollTrigger: null,
    };
  },
  methods: {
    setImgRef(el) {
      if (el) this.imgEls.push(el);
    },

    setActive(i) {
      if (i === this.activeStep) return;
      this.activeStep = i;
      this.$emit("step-change", i);

      // crossfade images
      this.imgEls.forEach((img, idx) => {
        gsap.to(img, {
          autoAlpha: idx === i ? 1 : 0,
          duration: 0.25,
          ease: "power2.out",
          overwrite: true,
        });
      });

      // subtle copy pop
      gsap.fromTo(
        this.$refs.copy,
        { autoAlpha: 0.85, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out" }
      );
    },

    scrollToStep(i) {
      const st = this.scrollTrigger;
      if (!st) return;

      const start = st.start;
      const end = st.end;
      const target = start + (end - start) * (i / 3) + 2;

      const lenis = window.__lenis;
      if (lenis && lenis.stop) lenis.stop();

      gsap.to(window, {
        duration: 0.9,
        ease: "power2.out",
        scrollTo: target,
        onComplete: () => {
          if (lenis && lenis.start) lenis.start();
        },
      });
    },
  },

  mounted() {
    this.$nextTick(() => {
      // de-dupe ref arrays
      this.imgEls = Array.from(new Set(this.imgEls));
      this.imgEls.forEach((img, i) => gsap.set(img, { autoAlpha: i === 0 ? 1 : 0 }));

      const section = this.$refs.section;
      const pin = this.$refs.pin;

      this.scrollTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=2200",
        pin,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(2, Math.floor(self.progress * 3 + 1e-6));
          this.setActive(idx);
        },
      });

      // initial emit
      this.$emit("step-change", this.activeStep);
    });
  },

  beforeDestroy() {
    if (this.scrollTrigger) this.scrollTrigger.kill();
  },
};
</script>

<style scoped lang="scss">
.s1{
  position: relative;
}

.pin{
  height: 100vh;
  position: relative;
  padding: 110px 22px 22px;
}

.wrap{
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 34px;
  align-items: stretch;
}


.left{
  padding-left: 8px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end; /* put copy in lower-left like Webflow */
  padding-bottom: 96px;
}


.title{
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.02em;
  font-size: clamp(42px, 4.8vw, 88px);
  line-height: .94;
  margin: 0 0 14px;
  color: var(--green);
  white-space: pre-line;
}

.desc{
  margin: 0;
  max-width: 500px;
  font-size: 15px;
  line-height: 1.6;
  color: rgba(183,255,0,.92);
}

.right{}

.media{
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 34px;
  overflow: hidden;
  background: rgba(255,255,255,.03);
}

.img{
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  visibility: hidden;
}

.shade{
  position: absolute;
  inset: 0;
  background: radial-gradient(800px 500px at 20% 30%, rgba(183,255,0,.10), rgba(0,0,0,.35) 55%, rgba(0,0,0,.55));
}

.icon{
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 86px;
  height: 86px;
  color: var(--green);
  opacity: .9;
}

.icon svg{
  width: 100%;
  height: 100%;
}

.counter{
  position: absolute;
  top: 24px;
  right: 24px;
  color: var(--green);
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: 32px;
  letter-spacing: -0.02em;
  opacity: .95;
}

@media (max-width: 900px){
  .left{ justify-content: flex-start; padding-bottom: 0; }
  .pin{ padding-top: 92px; }
  .wrap{
    grid-template-columns: 1fr;
    gap: 18px;
  }
  .media{
    border-radius: 26px;
    aspect-ratio: 16/10;
  }
  .counter{ top: 18px; right: 18px; }
}
</style>