<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <Footer />
    <MobileNav />
  </div>
</template>

<script setup>
useHead({
  title: 'Lumina Jewelry',
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'description', content: 'Ethically sourced luxury diamond jewelry' }
  ]
})
</script>

<style>
/* Custom colors and theme variables */
:root {
  --color-surface: #ffffff;
  --color-surface-container: #f5f5f5;
  --color-surface-container-low: #fafafa;
  --color-surface-variant: #e0e0e0;
  --color-on-primary: #ffffff;
  --color-primary: #1a1a1a;
  --color-secondary: #666666;
  --color-outline: #e0e0e0;
  --color-outline-variant: #f0f0f0;
}

.bg-surface {
  background-color: var(--color-surface);
}

.bg-surface-container {
  background-color: var(--color-surface-container);
}

.bg-surface-container-low {
  background-color: var(--color-surface-container-low);
}

.bg-surface-variant {
  background-color: var(--color-surface-variant);
}

.bg-primary {
  background-color: var(--color-primary);
}

.text-primary {
  color: var(--color-primary);
}

.text-secondary {
  color: var(--color-secondary);
}

.text-on-primary {
  color: var(--color-on-primary);
}

.border-outline {
  border-color: var(--color-outline);
}

.border-outline-variant {
  border-color: var(--color-outline-variant);
}
</style>
