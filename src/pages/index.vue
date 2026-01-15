<template>
  <div class="page">
    <Header v-show="headerVisible" :activeStep="activeStep" @jump-step="jumpStep" />

    <main class="main">
      <Section1 ref="section1" @step-change="activeStep = $event" />
      <Section2 />
      <Etc />
    </main>
  </div>
</template>

<script>
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Header from "@/components/header.vue";
import Section1 from "@/components/section-1.vue";
import Section2 from "@/components/section-2.vue";
import Etc from "@/components/etc.vue";

gsap.registerPlugin(ScrollTrigger);

export default {
  name: "IndexPage",
  components: { Header, Section1, Section2, Etc },
  data() {
    return {
      activeStep: 0,
      headerVisible: true,
      headerST: null,
    };
  },
  methods: {
    jumpStep(i) {
      // Delegate to Section1 (only meaningful while user is in section 1)
      const s1 = this.$refs.section1;
      if (s1 && s1.scrollToStep) s1.scrollToStep(i);
    },
  },
  mounted() {
    // Show the header ONLY during Section 1 (plan / design / build toggle)
    this.$nextTick(() => {
      this.headerST = ScrollTrigger.create({
        trigger: "#sec-1",
        start: "top top",
        end: "bottom top",
        onEnter: () => (this.headerVisible = true),
        onEnterBack: () => (this.headerVisible = true),
        onLeave: () => (this.headerVisible = false),
        onLeaveBack: () => (this.headerVisible = false),
      });
    });
  },
  beforeDestroy() {
    if (this.headerST) this.headerST.kill();
  },
};
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background: #0a0c0e;
  color: #eaeef5;
}

.main {
  padding-top: 0;
}
</style>
