<template>
  <div class="pt-32 pb-24 px-6 md:px-10 max-w-[1440px] mx-auto">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
      <!-- Shopping Bag List -->
      <div class="lg:col-span-8">
        <h1 class="text-4xl md:text-5xl mb-12">Your Bag ({{ items.length }})</h1>

        <div class="flex flex-col gap-12">
          <div
            v-for="item in items"
            :key="item.id"
            class="flex flex-col md:flex-row gap-10 pb-12 border-b border-outline-variant/30"
          >
            <div class="w-full md:w-56 aspect-[3/4] overflow-hidden bg-surface-container">
              <img
                :src="item.image"
                :alt="item.name"
                class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            <div class="flex-1 flex flex-col justify-between">
              <div class="flex justify-between items-start gap-4">
                <div>
                  <h2 class="text-2xl mb-3">{{ item.name }}</h2>
                  <p class="text-[10px] font-semibold tracking-widest uppercase text-secondary">
                    {{ item.specs }}
                  </p>
                </div>
                <span class="text-xl font-medium">${{ item.price.toLocaleString() }}</span>
              </div>

              <div class="flex justify-between items-end mt-12">
                <div class="flex items-center border border-outline px-6 py-3 gap-8">
                  <button class="hover:opacity-60"><Minus :size="16" /></button>
                  <span class="text-xs font-bold tracking-widest">{{ item.quantity.toString().padStart(2, '0') }}</span>
                  <button class="hover:opacity-60"><Plus :size="16" /></button>
                </div>
                <button class="text-[10px] font-bold tracking-widest uppercase text-secondary underline underline-offset-8 hover:text-primary transition-colors flex items-center gap-2">
                  REMOVE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Summary Sidebar -->
      <div class="lg:col-span-4">
        <div class="bg-surface-container-low p-10 lg:p-12 sticky top-28 border border-outline-variant/30">
          <h3 class="text-2xl mb-10">Order Summary</h3>

          <div class="flex flex-col gap-6 font-medium border-b border-outline-variant/30 pb-10 mb-10">
            <div class="flex justify-between">
              <span class="text-secondary text-sm">Subtotal</span>
              <span>${{ subtotal.toLocaleString() }}.00</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-secondary text-sm">Complimentary Shipping</span>
              <span class="text-[10px] font-bold uppercase tracking-widest">FREE</span>
            </div>
            <div class="flex justify-between">
              <span class="text-secondary text-sm">Estimated Tax</span>
              <span>$0.00</span>
            </div>
          </div>

          <div class="flex justify-between items-end mb-10">
            <span class="text-xl">Total</span>
            <span class="text-2xl font-bold">${{ subtotal.toLocaleString() }}.00</span>
          </div>

          <button class="w-full bg-primary text-on-primary py-6 text-[10px] font-semibold uppercase tracking-[0.3em] shadow-lg hover:bg-black/90 active:scale-[0.98] transition-all">
            Proceed to Checkout
          </button>

          <div class="mt-12 flex flex-col gap-6">
            <div
              v-for="benefit in benefits"
              :key="benefit.label"
              class="flex items-center gap-4 text-secondary"
            >
              <component :is="benefit.icon" :size="20" class="text-secondary/60" />
              <span class="text-[9px] font-bold uppercase tracking-widest">{{ benefit.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Trash2, Minus, Plus, Verified, Truck, RotateCcw } from 'lucide-vue-next';

interface CartItem {
  id: string;
  name: string;
  specs: string;
  price: number;
  image: string;
  quantity: number;
}

const items = ref<CartItem[]>([
  {
    id: 'solitaire-04',
    name: 'Solitaire No. 04',
    specs: '2.0 CARAT • ROUND BRILLIANT • PLATINUM',
    price: 12400,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSB-3FwzoqpECsiAhGNRUkaRglmYE6IydLA0WujzZElHJ4sJQTOsXDoCDuB522KTB0v0-rKt5HCAcM5D-M3MuRPCfUT1Mb3uY6YXNHI7Az5uqKnayY4IWuTlrpbgA3mdaY3jDQhQrEPzelpW0cxUk11OqiPbrUoW_cY6rizycFreNYOq-_qs2rf5dSLcbId1gK19ZZegcz-s2MjgKH4grroOHokHFUnqiFtAkVtOuNUCQ1YMDuYZuGoLjfJObGmNPPhUJ64kLI9XJO',
    quantity: 1
  },
  {
    id: 'ethereal-studs',
    name: 'Ethereal Studs',
    specs: '1.5 CARAT TOTAL • EMERALD CUT • 14K WHITE GOLD',
    price: 4200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbu5KIM6q7ln9KcnkTucwETY94bT9sQi6tvELISR8A979pRTNS_pqyQNBYZmPPijmJAuEqHdiGn9JIxOa6AfjNblIaDD5xEzvblLgqSderFdj_ybwFfbTACG2ZVcBiELmhKTMVQWsgRUCNSyDoV8sNzFkVSQpDwDl60bjkds2IMyJjcuXRqCJrSbRWDc6r8CmqQ9-FmH0jSIGfN6W_9PC-wMc1CB5aEnNQzmAq8zCK5IrQSBiqZpQi0Xv5CQvXKN8rcQQnn6-XedBR',
    quantity: 1
  }
]);

const benefits = [
  { icon: Verified, label: 'Ethically Sourced & Certified' },
  { icon: Truck, label: 'Insured Overnight Delivery' },
  { icon: RotateCcw, label: '30-Day Bespoke Returns' }
];

const subtotal = computed(() =>
  items.value.reduce((acc, item) => acc + (item.price * item.quantity), 0)
);

useHead({
  title: 'Shopping Bag - Lumina'
});
</script>
