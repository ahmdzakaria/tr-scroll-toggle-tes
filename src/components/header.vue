<template>
  <header class="header">
    <nav class="nav" aria-label="Steps">
      <button
        v-for="(s, i) in steps"
        :key="s"
        type="button"
        class="btn"
        :class="{ active: activeStep === i }"
        @click="$emit('jump-step', i)"
      >
        {{ s }}
      </button>
    </nav>
  </header>
</template>

<script>
export default {
  name: "HeaderBar",
  props: {
    activeStep: { type: Number, default: 0 },
  },
  data() {
    return { steps: ["plan", "design", "build"] };
  },
};
</script>

<style scoped lang="scss">
.header{
  position: fixed;
  top: 22px;
  left: 22px;
  z-index: 50;
  pointer-events: none; /* nav handles pointer */
}

.nav{
  display:flex;
  gap: 14px;
  align-items: baseline;
  pointer-events: auto;
}

.btn{
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
  text-transform: lowercase;
  font-family: var(--sans);
  /*
    Use a clamp so the header stays readable on mobile without overflowing.
    The reference feels "large" on desktop but scales down smoothly.
  */
  font-weight: 500;
  font-size: clamp(18px, 3.2vw, 34px);
  line-height: 1;
  letter-spacing: -0.03em;
  color: rgba(183,255,0,.22);
  position: relative;
}

.btn.active{
  color: var(--green);
}

.btn.active::after{
  content:"";
  position:absolute;
  left:0;
  bottom: -8px;
  width: 100%;
  height: 3px;
  background: var(--green);
  opacity: .95;
}

@media (max-width: 900px){
  .header{ top: 16px; left: 16px; }
}

@media (max-width: 420px){
  .nav{ gap: 12px; }
  .btn.active::after{ bottom: -8px; height: 3px; }
}
</style>
