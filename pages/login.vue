<template>
  <div class="min-h-screen pt-16 flex flex-col md:flex-row">
    <!-- Visual Storytelling Column -->
    <section class="hidden md:flex md:w-1/2 bg-surface-container relative items-center justify-center p-20 overflow-hidden">
      <Transition
        appear
        enter-active-class="transition-all duration-1500"
        enter-from-class="scale-110 opacity-0"
        enter-to-class="scale-100 opacity-100"
      >
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMQgkL5ln2bz3TH80-z3-DW2hSb0kZkttq5IsEPIihMiC_doSaFad_iBKWh6Hs2gxt1ile8bkCQmLm8FrQB326wmiOn5fNlPBxZIy3YkrgTIleoHCXTu-P35HpabKiiq0CUB0n5hIMPX6kJv3nLUIwFfkvHYxU12IFD3RHAjuBVl9_xYjhrKVCHv9BpA749ju3Mu8AhiIijwZj8Nem63T4i6EFyUxZWhzr32JQGLh3HrdofM9pWR81lHqUWhP0ayljhkVpO8yVlzXG"
          alt="Luxury Jewelry"
          class="absolute inset-0 w-full h-full object-cover grayscale opacity-50"
        />
      </Transition>
      <div class="absolute inset-0 bg-black/10" />
      <div class="relative z-10 text-center max-w-md">
        <Transition
          appear
          enter-active-class="transition-all duration-1000 delay-500"
          enter-from-class="opacity-0 translate-y-8"
          enter-to-class="opacity-100 translate-y-0"
        >
          <h2 class="text-4xl lg:text-5xl text-white mb-8 drop-shadow-lg">
            The Purity of Light.
          </h2>
        </Transition>
        <Transition
          appear
          enter-active-class="transition-all duration-1000 delay-800"
          enter-from-class="opacity-0 translate-y-5"
          enter-to-class="opacity-100 translate-y-0"
        >
          <p class="text-lg text-white/90 font-light">
            Experience laboratory-grown diamonds that mirror the complexity of the stars, crafted with ethical precision.
          </p>
        </Transition>
      </div>
    </section>

    <!-- Functional Login Column -->
    <section class="w-full md:w-1/2 flex items-center justify-center py-24 px-10 bg-surface">
      <div class="w-full max-w-[420px]">
        <div class="mb-16">
          <h1 class="text-4xl mb-3">Welcome Back</h1>
          <p class="text-secondary font-light">Please enter your details to access your account.</p>
        </div>

        <form class="space-y-10">
          <div class="relative flex flex-col gap-2">
            <label class="text-[10px] font-bold uppercase tracking-widest text-secondary">Email Address</label>
            <input
              type="email"
              placeholder="e.g. julian@lumina.com"
              class="bg-transparent border-b border-outline-variant py-4 px-0 focus:border-primary focus:ring-0 text-sm outline-none transition-colors"
            />
          </div>

          <div class="relative flex flex-col gap-2">
            <div class="flex justify-between items-center">
              <label class="text-[10px] font-bold uppercase tracking-widest text-secondary">Password</label>
              <a href="#" class="text-[10px] font-bold uppercase tracking-widest underline underline-offset-4 hover:text-secondary opacity-60">Forgot Password?</a>
            </div>
            <input
              type="password"
              class="bg-transparent border-b border-outline-variant py-4 px-0 focus:border-primary focus:ring-0 text-sm outline-none transition-colors"
            />
          </div>

          <div class="pt-4">
            <button class="w-full bg-primary text-on-primary py-5 text-[10px] font-semibold uppercase tracking-[0.3em] shadow-lg active:scale-[0.98] transition-all">
              Sign In
            </button>
          </div>

          <div class="flex items-center gap-6 py-4">
            <div class="h-px bg-outline-variant/30 flex-1" />
            <span class="text-[10px] font-bold uppercase tracking-widest text-secondary/40 whitespace-nowrap">OR</span>
            <div class="h-px bg-outline-variant/30 flex-1" />
          </div>

          <div class="grid grid-cols-1 gap-4">
            <button class="flex items-center justify-center gap-3 w-full border border-primary text-primary py-5 text-[10px] font-semibold uppercase tracking-[0.2em] hover:bg-surface-container transition-all active:scale-[0.98]">
              <Cloud :size="16" /> Continue with Google
            </button>
            <button class="flex items-center justify-center gap-3 w-full border border-primary text-primary py-5 text-[10px] font-semibold uppercase tracking-[0.2em] hover:bg-surface-container transition-all active:scale-[0.98]">
              <Apple :size="16" /> Continue with Apple
            </button>
          </div>
        </form>

        <div class="mt-20 text-center">
          <p class="text-sm text-secondary font-light">
            New to Lumina? <a href="#" class="font-bold underline underline-offset-8 text-primary uppercase text-[10px] tracking-widest">Create an Account</a>
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Cloud, Apple } from 'lucide-vue-next';

useHead({
  title: 'Sign In - Lumina'
});
</script>
