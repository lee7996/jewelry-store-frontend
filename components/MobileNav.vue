<template>
  <nav class="md:hidden fixed bottom-0 left-0 w-full h-16 bg-surface border-t border-outline-variant/30 flex justify-around items-center z-50 px-4">
    <NuxtLink
      v-for="item in navItems"
      :key="item.label"
      :to="item.path"
      class="flex flex-col items-center gap-1 transition-all"
      :class="route.path === item.path ? 'text-primary' : 'text-secondary'"
    >
      <component :is="item.icon" :size="20" />
      <span class="text-[10px] uppercase font-semibold tracking-wider">{{ item.label }}</span>
      <Transition
        enter-active-class="transition-all duration-300"
        leave-active-class="transition-all duration-300"
        enter-from-class="opacity-0 scale-0"
        enter-to-class="opacity-100 scale-100"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-0"
      >
        <div v-if="route.path === item.path" class="absolute top-0 w-8 h-[2px] bg-primary" />
      </Transition>
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
import { Home, Diamond, Sparkles, User } from 'lucide-vue-next';

const route = useRoute();

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Diamond, label: 'Shop', path: '/shop' },
  { icon: Sparkles, label: 'Design', path: '/design' },
  { icon: User, label: 'Profile', path: '/profile' },
];
</script>
