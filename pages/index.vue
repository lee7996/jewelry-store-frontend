<template>
  <div class="pt-16">
    <!-- Hero Section -->
    <section class="relative h-[85vh] md:h-[90vh] overflow-hidden flex items-center justify-center">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMSmb-HdW06Eds74JVhagKrGTuFxF6VzviZfrsYlTO9wSPLsFPUU6cSJI9hdizZcC179dVjI4msurWTUiK8JB_o575BLdpPhgGERCRelVQzKDGtSbe4xlwWOUFhfSsl6eToGKD4Wcmrdrp-H8VrjBTjrlZ7VZY9hmfeSbqiAp9vRjKzhkM2xyqby6-y0J_5Wfk73Adao1U_hrdhY0GjzrpNDoUHlgszaOTX53lacD-CMeHvX-UNxEHbAURAVf4c8ehc7D48GJJIUN1"
        alt="Luxury Diamond Ring"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="relative z-10 text-center px-6 max-w-4xl">
        <Transition
          appear
          enter-active-class="transition-all duration-1000 ease-out"
          enter-from-class="opacity-0 translate-y-8"
          enter-to-class="opacity-100 translate-y-0"
        >
          <h1 class="text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight text-primary drop-shadow-sm">
            The Brilliance of <br /> Conscious Luxury
          </h1>
        </Transition>

        <Transition
          appear
          enter-active-class="transition-all duration-1000 ease-out delay-300"
          enter-from-class="opacity-0 translate-y-5"
          enter-to-class="opacity-100 translate-y-0"
        >
          <p class="text-lg md:text-xl text-secondary mb-10 max-w-2xl mx-auto font-light">
            Ethically sourced, masterfully crafted, and designed to capture a lifetime of moments.
          </p>
        </Transition>

        <Transition
          appear
          enter-active-class="transition-all duration-1000 delay-600"
          enter-from-class="opacity-0"
          enter-to-class="opacity-100"
        >
          <NuxtLink to="/shop" class="inline-block bg-primary text-on-primary px-12 py-5 uppercase text-xs font-semibold tracking-[0.2em] hover:bg-black/90 transition-all active:scale-95">
            Discover the Collection
          </NuxtLink>
        </Transition>
      </div>
    </section>

    <!-- Iconic Collections -->
    <section class="py-24 px-6 md:px-10 max-w-[1440px] mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl mb-4">Iconic Collections</h2>
        <div class="w-12 h-[1px] bg-primary mx-auto"></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <NuxtLink
          v-for="col in collections"
          :key="col.id"
          to="/shop"
          class="group cursor-pointer"
        >
          <div class="aspect-[3/4] overflow-hidden mb-6 bg-surface-container">
            <img
              :src="col.image"
              :alt="col.name"
              class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          <h3 class="text-2xl mb-2">{{ col.name }}</h3>
          <span class="text-xs uppercase font-semibold tracking-widest text-secondary group-hover:border-b group-hover:border-primary transition-all inline-block pb-1">
            {{ col.cta }}
          </span>
        </NuxtLink>
      </div>
    </section>

    <!-- Social Proof Section -->
    <section class="bg-surface-container-low py-24">
      <div class="px-6 md:px-10 max-w-[1440px] mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">Social Proof</span>
            <h2 class="text-3xl md:text-4xl">Spotted in Lumina</h2>
          </div>
          <a href="#" class="text-xs font-semibold uppercase border-b border-primary pb-1 flex items-center gap-2 group">
            View Editorial <ArrowRight :size="12" class="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div
            v-for="(img, idx) in gallery"
            :key="idx"
            class="aspect-square overflow-hidden bg-surface-container"
            :class="{ 'mt-8 md:mt-12': idx % 2 !== 0 }"
          >
            <img
              :src="img"
              alt="Gallery item"
              class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="py-32 px-6 md:px-10 max-w-2xl mx-auto text-center">
      <h2 class="text-3xl md:text-4xl mb-6">The Collective</h2>
      <p class="text-secondary mb-12 leading-relaxed">
        Join our inner circle for early access to new collections and ethically sourced diamonds.
      </p>
      <form class="flex flex-col md:flex-row gap-4 items-center">
        <input
          type="email"
          placeholder="ENTER YOUR EMAIL"
          class="w-full bg-transparent border-b border-outline py-4 px-0 focus:border-primary focus:ring-0 text-xs font-semibold tracking-widest outline-none transition-colors"
        />
        <button class="w-full md:w-auto bg-primary text-on-primary px-12 py-4 uppercase text-xs font-semibold tracking-widest hover:bg-black/90 transition-all whitespace-nowrap">
          Subscribe
        </button>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next';
import { COLLECTIONS, GALLERY } from '~/data/products';

const collections = COLLECTIONS;
const gallery = GALLERY;

useHead({
  title: 'Home - Lumina Jewelry'
});
</script>
