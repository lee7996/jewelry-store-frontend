<template>
  <div class="pt-32 pb-24 px-6 md:px-10 max-w-[1440px] mx-auto">
    <!-- Header -->
    <div class="text-center mb-16">
      <h1 class="text-4xl md:text-5xl mb-6">Engagement Rings</h1>
      <p class="text-secondary max-w-2xl mx-auto font-light leading-relaxed">
        Discover our collection of ethically sourced, laboratory-grown diamond rings, meticulously crafted for a lifetime of brilliance.
      </p>
    </div>

    <!-- Filter Bar -->
    <nav class="sticky top-16 bg-surface/90 backdrop-blur-md z-40 py-6 mb-16 border-b border-outline-variant/30 flex flex-wrap items-center justify-between gap-6">
      <div class="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:pb-0">
        <button
          v-for="(filter, idx) in filters"
          :key="filter"
          class="flex items-center gap-2 px-6 py-2.5 text-[10px] font-semibold tracking-widest uppercase transition-all"
          :class="idx === 0 ? 'bg-primary text-on-primary' : 'border border-outline hover:bg-surface-container'"
        >
          {{ filter }} <ChevronDown :size="12" />
        </button>
      </div>

      <div class="flex items-center gap-4 text-[10px] font-semibold tracking-widest text-secondary uppercase">
        <span class="flex items-center gap-1">Sort By: Featured <ChevronDown :size="12" /></span>
        <div class="w-[1px] h-4 bg-outline-variant/50 hidden md:block"></div>
        <button class="hidden md:flex items-center gap-1">Grid <LayoutGrid :size="12" /></button>
      </div>
    </nav>

    <!-- Product Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
      <NuxtLink
        v-for="product in products"
        :key="product.id"
        :to="`/product/${product.id}`"
        class="group flex flex-col"
      >
        <div class="relative aspect-[4/5] bg-surface-container-low overflow-hidden mb-8">
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span class="bg-white text-primary px-8 py-4 text-[10px] font-semibold tracking-[0.2em] uppercase shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              Quick View
            </span>
          </div>
        </div>

        <div class="flex justify-between items-start gap-4">
          <div>
            <h3 class="text-2xl mb-1">{{ product.name }}</h3>
            <p class="text-[10px] uppercase font-semibold tracking-[0.2em] text-secondary">
              {{ product.specs.metal }} • {{ product.specs.carat }} Carat
            </p>
          </div>
          <span class="text-lg font-medium">${{ product.price.toLocaleString() }}</span>
        </div>
      </NuxtLink>
    </div>

    <!-- Pagination -->
    <div class="mt-32 pt-16 border-t border-outline-variant/30 flex justify-center items-center gap-12">
      <button class="text-xs font-semibold tracking-widest text-secondary hover:text-primary transition-colors disabled:opacity-30 uppercase flex items-center gap-2">
        <ChevronDown :size="12" class="rotate-90" /> Previous
      </button>
      <div class="flex gap-8 text-xs font-semibold tracking-widest">
        <span class="text-primary border-b border-primary pb-1">1</span>
        <span v-for="n in [2, 3, '...', 12]" :key="n" class="text-secondary hover:text-primary cursor-pointer transition-colors">{{ n }}</span>
      </div>
      <button class="text-xs font-semibold tracking-widest text-secondary hover:text-primary transition-colors uppercase flex items-center gap-2">
        Next <ChevronDown :size="12" class="-rotate-90" />
      </button>
    </div>

    <!-- Responsible Luxury Messaging -->
    <section class="mt-32 bg-surface-container-low p-10 md:p-20 flex flex-col md:flex-row items-center gap-16">
      <div class="w-full md:w-1/2">
        <h2 class="text-3xl md:text-4xl mb-8">Responsible Luxury</h2>
        <p class="text-secondary mb-10 leading-relaxed font-light">
          At LUMINA, we believe that true brilliance should not come at a cost to the earth or its people. Every diamond in our collection is laboratory-grown in carbon-neutral facilities and set in 100% recycled precious metals. Our craftsmanship is a testament to the fact that ethics and elegance are not mutually exclusive.
        </p>
        <button class="border border-primary px-10 py-5 text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-primary hover:text-on-primary transition-all">
          Our Sustainability Commitment
        </button>
      </div>
      <div class="w-full md:w-1/2 aspect-[16/9] overflow-hidden bg-surface-variant">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXMRT404kl4ryX8GqSFhVK04_PRLWDlcjDkWOwXUAxRcn_NgPbgHm_Pruu1L59jTTN7UCgSmNASeZjOE8k2ze24su_oG1nvelQORE3V9_xtHxbLChfq4JfZbUG8NXbOLFmyrDWTxfhzyleC8U8Ict1CbF5_vKK8cMwglLf5c_HtZxqeAJdZdJZJ4ckUQ8MV1TwBRem5y-MmhM3rQsZN4YsIgmXhzkLRs8KF2C6EDGlYsNttpK4smMlsDs2ZEHPGorBHX_qhdkbnGYR"
          alt="Craftsmanship"
          class="w-full h-full object-cover"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ChevronDown, LayoutGrid } from 'lucide-vue-next';
import { PRODUCTS } from '~/data/products';

const products = PRODUCTS;
const filters = ['Shape: All', 'Material', 'Style', 'Price'];

useHead({
  title: 'Shop Engagement Rings - Lumina'
});
</script>
