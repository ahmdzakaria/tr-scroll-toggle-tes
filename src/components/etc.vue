<template>
  <section class="ty" id="sec-3">
    <h2 class="text">Thank you</h2>
  </section>
</template>

<script>
export default { name: "ThankYou" };
</script>

<style scoped lang="scss">
.ty{
  height: 100vh;
  display: grid;
  place-items: center;
}

.text{
  margin: 0;
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(42px, 6vw, 96px);
  color: var(--green);
  letter-spacing: -0.03em;
}
</style>
