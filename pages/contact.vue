<template>
  <div class="pt-32 pb-24 px-6 md:px-10 max-w-[1440px] mx-auto">
    <!-- Hero Section -->
    <section class="text-center mb-24 max-w-3xl mx-auto">
      <h1 class="text-4xl md:text-6xl mb-8 leading-tight">Get in Touch</h1>
      <p class="text-lg md:text-xl text-secondary font-light leading-relaxed">
        Whether you seek a bespoke creation or guidance on choosing the perfect stone, our artisans and diamond experts are here to assist you.
      </p>
    </section>

    <!-- Main Content -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
      <!-- Left Column: Info -->
      <div class="lg:col-span-5 flex flex-col gap-20">
        <div class="aspect-[4/5] bg-surface-container overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJaVYKZ-ip5d447VfROjuiJmhWwcSy-2rabNPxzSZjql5mLLHczpSn6PEnpx54pjzQ0ELIKaSaz4LOoulcw6hlAgzySDuMn_mvTRMI5uFXXxv4YHdPhhM5jQ8t9RZzmYQ5YQjSsorE_1xx2mOOrRfbIU1DhxOgLxA2sn6R6TZNJDbMoJ5bgTzhcx_2-uWd706ACmlP7CqUmiow7LMIvxcF9a59XDw68rO-OnMG39UcegSSfXU0AI2bFDVA797y2-u9Cx6sXSo5Q4zs"
            alt="Showroom"
            class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>

        <div class="flex flex-col gap-12">
          <div class="space-y-4">
            <h3 class="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary">Concierge Services</h3>
            <p class="text-2xl font-serif">consult@lumina.com</p>
            <p class="text-lg text-secondary font-light">+1 (800) LUMINA-0</p>
          </div>

          <div class="space-y-4">
            <h3 class="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">Flagship Gallery</h3>
            <p class="text-lg text-secondary font-light leading-relaxed">
              720 Fifth Avenue<br />
              New York, NY 10019
            </p>
          </div>

          <a href="#" class="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-primary pb-1 flex items-center gap-3 w-fit group">
            Visit FAQ Center <ArrowRight :size="16" class="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <!-- Right Column: Form -->
      <div class="lg:col-span-7 bg-white p-10 md:p-20 border border-outline-variant/20 shadow-sm">
        <form class="flex flex-col gap-16">
          <div class="flex flex-col gap-4 group">
            <label class="text-[10px] font-bold uppercase tracking-widest text-secondary group-focus-within:text-primary transition-colors">Your Name</label>
            <input
              type="text"
              placeholder="ALEXANDER STERLING"
              class="bg-transparent border-b border-outline-variant py-4 px-0 focus:border-primary focus:ring-0 text-lg outline-none transition-all placeholder:text-surface-dim"
            />
          </div>

          <div class="flex flex-col gap-4 group">
            <label class="text-[10px] font-bold uppercase tracking-widest text-secondary group-focus-within:text-primary transition-colors">Email Address</label>
            <input
              type="email"
              placeholder="ALEXANDER@EXAMPLE.COM"
              class="bg-transparent border-b border-outline-variant py-4 px-0 focus:border-primary focus:ring-0 text-lg outline-none transition-all placeholder:text-surface-dim"
            />
          </div>

          <div class="flex flex-col gap-4 group">
            <label class="text-[10px] font-bold uppercase tracking-widest text-secondary group-focus-within:text-primary transition-colors">Service Inquiry</label>
            <select class="bg-transparent border-b border-outline-variant py-4 px-0 focus:border-primary focus:ring-0 text-lg outline-none appearance-none transition-all">
              <option>BESPOKE DESIGN</option>
              <option>DIAMOND CONSULTATION</option>
              <option>REPAIR & CARE</option>
              <option>OTHER</option>
            </select>
          </div>

          <div class="flex flex-col gap-4 group">
            <label class="text-[10px] font-bold uppercase tracking-widest text-secondary group-focus-within:text-primary transition-colors">Message</label>
            <textarea
              rows="4"
              placeholder="HOW MAY WE ASSIST YOU?"
              class="bg-transparent border-b border-outline-variant py-4 px-0 focus:border-primary focus:ring-0 text-lg outline-none resize-none transition-all placeholder:text-surface-dim"
            />
          </div>

          <button class="w-full bg-primary text-on-primary py-8 text-[10px] font-semibold uppercase tracking-[0.4em] shadow-xl hover:bg-black/90 active:scale-[0.98] transition-all">
            Send Message
          </button>
        </form>
      </div>
    </div>

    <!-- FAQ Teaser -->
    <section class="mt-32 pt-32 border-t border-outline-variant/30 text-center flex flex-col items-center">
      <span class="text-[10px] font-bold uppercase tracking-[0.4em] text-secondary mb-8 block">Common Inquiries</span>
      <h2 class="text-3xl md:text-4xl mb-16">Find answers instantly</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto mb-16">
        <div class="p-10 bg-surface-container-low flex flex-col gap-4">
          <h4 class="text-[10px] font-bold uppercase tracking-widest flex items-center gap-3">
            <Truck :size="16" /> Shipping & Returns
          </h4>
          <p class="text-secondary font-light leading-relaxed">
            Complimentary insured shipping on all global orders over $5,000.
          </p>
        </div>
        <div class="p-10 bg-surface-container-low flex flex-col gap-4">
          <h4 class="text-[10px] font-bold uppercase tracking-widest flex items-center gap-3">
            <Verified :size="16" /> Ethical Sourcing
          </h4>
          <p class="text-secondary font-light leading-relaxed">
            Every Lumina diamond is conflict-free and ethically traced.
          </p>
        </div>
      </div>

      <a href="#" class="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-primary pb-1 group flex items-center gap-3">
        Browse Full Help Center <Search :size="16" class="group-hover:scale-110 transition-transform" />
      </a>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, Truck, Verified, Search } from 'lucide-vue-next';

useHead({
  title: 'Contact Us - Lumina'
});
</script>
