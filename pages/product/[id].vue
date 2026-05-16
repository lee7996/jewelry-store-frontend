<template>
  <div class="pt-24 pb-24">
    <div class="max-w-[1440px] mx-auto px-6 md:px-10">
      <!-- Breadcrumbs -->
      <nav class="flex items-center gap-2 text-[10px] font-semibold tracking-widest uppercase text-secondary mb-12">
        <NuxtLink to="/">Home</NuxtLink> <ChevronRight :size="12" />
        <NuxtLink to="/shop">Engagement</NuxtLink> <ChevronRight :size="12" />
        <span class="text-primary">{{ product?.name }}</span>
      </nav>

      <div v-if="product" class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Gallery Sidebar -->
        <div class="lg:col-span-8 flex flex-col gap-6">
          <div class="w-full aspect-[4/5] bg-surface-container-low overflow-hidden">
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="grid grid-cols-2 gap-6">
            <div class="aspect-square bg-surface-container-low overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL5daBAmzc9LN_rCPZia67rsKWTSBbNC_XyokAwtx-nXAL8gsE0XboEkXfMTn_ToRV7LGX2280b4I9eekYrTJqXCw0LDBZ3dFSj3F_W2f56z8CvPBnlXF-ySvKXTYZ-lzG8Fg4C0lQZIUVyZlf8aFt2J0ObcjAbrMsEY12rLaolnzmbsOPGn-wsm4L3XYcXAULT1z8ceWM2BHZxlgBRHt2CEkssemfNV-b1Wden1pdMGVAvIIrnWwuMmbBpdbJ-gwDwXcOR2HwdUz-"
                alt="Side View"
                class="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
            <div class="aspect-square bg-surface-container-low overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOqDna5CtjYoxaumd10oShFka-AgOU5B4PhIXY73lLFS7DOQ72IxmJML6tAvwRxlFtUAqATIsBzgzr3hxYKXbq3c1t7p4GFT7lY3LifzMfobR6YA2qf_DXQ9bDUVtgnd4enaIe2ztTozZbOdw3MLQhOCLarqpzMeOJi_7WhZfZfYG4V9TVOsPyESUoBxH9W5_KNIRkOUJgZ3OmIrfzn8j7bQHqb8MvmYQVh3FtwI2nIcPuqFvLeG24P4dXa2-MzMiXlHk0tCzFb-79"
                alt="Lifestyle"
                class="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
          </div>
        </div>

        <!-- Product Details Sidebar -->
        <div class="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-10">
          <div>
            <span class="text-[10px] font-semibold tracking-[0.2em] uppercase text-secondary mb-3 block">
              Solitaire Collection
            </span>
            <h1 class="text-4xl md:text-5xl mb-6">{{ product.name }}</h1>
            <p class="text-secondary leading-relaxed font-light mb-8">
              {{ product.description }}
            </p>
            <div class="text-3xl font-serif pt-8 border-t border-outline-variant/30">
              ${{ product.price.toLocaleString() }}.00
            </div>
          </div>

          <!-- Customizer -->
          <div class="flex flex-col gap-8">
            <div>
              <label class="text-[10px] font-bold uppercase tracking-widest mb-4 block">1. Select Metal</label>
              <div class="flex gap-4">
                <button
                  v-for="metal in metals"
                  :key="metal.name"
                  @click="selectedMetal = metal.name"
                  class="w-10 h-10 rounded-full border-2 transition-all p-0.5"
                  :class="selectedMetal === metal.name ? 'border-primary' : 'border-transparent'"
                  :title="metal.name"
                >
                  <div class="w-full h-full rounded-full border border-black/10 shadow-inner" :style="{ backgroundColor: metal.color }" />
                </button>
              </div>
            </div>

            <div>
              <div class="flex justify-between items-end mb-4">
                <label class="text-[10px] font-bold uppercase tracking-widest">2. Carat Weight</label>
                <button class="text-[10px] font-semibold tracking-widest uppercase underline text-secondary flex items-center gap-1">
                  <Ruler :size="12" /> Size Guide
                </button>
              </div>
              <div class="grid grid-cols-4 gap-2">
                <button
                  v-for="carat in carats"
                  :key="carat"
                  @click="selectedCarat = carat"
                  class="py-4 text-[10px] font-semibold tracking-widest uppercase transition-all border"
                  :class="selectedCarat === carat ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant hover:border-primary'"
                >
                  {{ carat }}
                </button>
              </div>
            </div>
          </div>

          <!-- CTAs -->
          <div class="flex flex-col gap-3">
            <button class="w-full bg-primary text-on-primary py-6 text-[10px] font-semibold uppercase tracking-[0.3em] hover:bg-black/90 transition-all shadow-lg active:scale-[0.98]">
              Add to Bag
            </button>
            <button class="w-full border border-primary text-primary py-6 text-[10px] font-semibold uppercase tracking-[0.3em] hover:bg-surface-container transition-all active:scale-[0.98]">
              Design Your Own
            </button>
          </div>

          <!-- Specs -->
          <div class="bg-surface-container-low p-8 text-center flex flex-col gap-8">
            <h3 class="text-[10px] font-bold uppercase tracking-widest border-b border-outline-variant pb-4">Diamond Specifications</h3>
            <div class="grid grid-cols-2 gap-y-8 gap-x-4">
              <div v-for="spec in specs" :key="spec.label">
                <span class="text-[10px] text-secondary block mb-1">{{ spec.label }}</span>
                <span class="text-sm font-bold uppercase tracking-wide">{{ spec.value }}</span>
              </div>
            </div>
            <button class="text-[10px] font-bold uppercase tracking-widest underline underline-offset-4 flex items-center justify-center gap-2">
              <FileText :size="12" /> View GIA Certificate
            </button>
          </div>
        </div>
      </div>

      <!-- Sticky Mobile Bar -->
      <Transition
        enter-active-class="transition-all duration-300"
        enter-from-class="translate-y-full"
        enter-to-class="translate-y-0"
        leave-active-class="transition-all duration-300"
        leave-from-class="translate-y-0"
        leave-to-class="translate-y-full"
      >
        <div v-if="product" class="md:hidden fixed bottom-16 left-0 w-full bg-white border-t border-outline-variant/30 p-5 flex items-center justify-between shadow-2xl z-40">
          <div>
            <span class="text-[10px] text-secondary uppercase tracking-widest block font-bold mb-1">Lumina Solitaire</span>
            <span class="text-lg font-serif">${{ product.price.toLocaleString() }}</span>
          </div>
          <button class="bg-primary text-on-primary px-10 py-4 text-[10px] font-semibold tracking-widest uppercase shadow-xl">
            Add to Bag
          </button>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight, Ruler, FileText } from 'lucide-vue-next';
import { PRODUCTS } from '~/data/products';

const route = useRoute();
const productId = route.params.id as string;

const product = PRODUCTS.find(p => p.id === productId);

const selectedMetal = ref(product?.specs.metal || 'Platinum');
const selectedCarat = ref(product?.specs.carat || '1.00');

const metals = [
  { name: 'Platinum', color: '#E5E4E2' },
  { name: '18K Yellow Gold', color: '#F3E5AB' },
  { name: '18K Rose Gold', color: '#FADADD' }
];

const carats = ['0.50', '1.00', '1.50', '2.00'];

const specs = computed(() => [
  { label: 'CUT', value: product?.specs.cut },
  { label: 'COLOR', value: product?.specs.color },
  { label: 'CLARITY', value: product?.specs.clarity },
  { label: 'CARAT', value: `${selectedCarat.value} ct` }
]);

useHead({
  title: product ? `${product.name} - Lumina` : 'Product Not Found'
});
</script>
