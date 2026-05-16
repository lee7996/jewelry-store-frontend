<template>
  <footer class="bg-surface-container-low py-20 px-6 md:px-10 flex flex-col items-center border-t border-outline-variant/20">
    <h2 class="text-3xl font-serif tracking-tighter mb-8">LUMINA</h2>

    <nav class="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12">
      <NuxtLink
        v-for="item in navItems"
        :key="item.label"
        :to="item.to"
        class="text-sm font-semibold uppercase tracking-widest text-secondary hover:text-primary underline underline-offset-4 decoration-outline-variant hover:decoration-primary transition-all"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>

    <p class="text-xs uppercase tracking-widest text-secondary/60">
      © 2024 LUMINA COLLECTIVE. ETHICALLY SOURCED.
    </p>
  </footer>
</template>

<script setup lang="ts">
const navItems = [
  { label: 'Sustainability', to: '#' },
  { label: 'Shipping', to: '#' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Privacy', to: '#' }
];
</script>
