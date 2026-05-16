<template>
  <header class="fixed top-0 left-0 w-full h-16 bg-surface/80 backdrop-blur-md z-50 border-b border-outline-variant/30 px-6 md:px-10 flex items-center justify-between">
    <button class="p-2 hover:opacity-60 transition-opacity">
      <Search :size="20" />
    </button>

    <NuxtLink to="/" class="text-xl md:text-2xl font-serif tracking-[0.3em] uppercase">
      Lumina
    </NuxtLink>

    <NuxtLink to="/cart" class="p-2 hover:opacity-60 transition-opacity">
      <ShoppingBag :size="20" />
    </NuxtLink>
  </header>
</template>

<script setup lang="ts">
import { Search, ShoppingBag } from 'lucide-vue-next';
</script>
