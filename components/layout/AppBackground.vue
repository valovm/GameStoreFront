<script setup lang="ts">
// Decorative animated backdrop — a fixed layer of soft, drifting colour "orbs"
// behind all content. This is the one place custom CSS is unavoidable
// (keyframes/blur aren't expressible via PrimeVue/PrimeFlex). Purely cosmetic
// and non-interactive; motion is disabled for users who prefer reduced motion.
</script>

<template>
  <div class="bg" aria-hidden="true">
    <span class="orb orb-1" />
    <span class="orb orb-2" />
    <span class="orb orb-3" />
  </div>
</template>

<style scoped>
.bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  will-change: transform;
}

.orb-1 {
  width: 42rem;
  height: 42rem;
  top: -12rem;
  left: -10rem;
  background: var(--p-primary-color);
  opacity: 0.22;
  animation: drift-1 24s ease-in-out infinite alternate;
}

.orb-2 {
  width: 38rem;
  height: 38rem;
  right: -8rem;
  bottom: -14rem;
  background: #8b5cf6;
  opacity: 0.2;
  animation: drift-2 30s ease-in-out infinite alternate;
}

.orb-3 {
  width: 30rem;
  height: 30rem;
  top: 35%;
  left: 45%;
  background: #06b6d4;
  opacity: 0.14;
  animation: drift-3 34s ease-in-out infinite alternate;
}

@keyframes drift-1 {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(8rem, 6rem) scale(1.15);
  }
}

@keyframes drift-2 {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(-10rem, -6rem) scale(1.1);
  }
}

@keyframes drift-3 {
  from {
    transform: translate(-6rem, 0) scale(0.9);
  }
  to {
    transform: translate(6rem, -8rem) scale(1.2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .orb {
    animation: none;
  }
}
</style>
