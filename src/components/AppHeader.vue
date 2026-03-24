<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-zinc-800 bg-black/95 backdrop-blur-md">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <RouterLink to="/" class="flex items-center space-x-2">
        <span class="font-display text-3xl font-black tracking-tighter">VG</span>
        <span class="hidden font-display text-xl font-bold uppercase tracking-widest sm:block">Vilain Garcon</span>
      </RouterLink>

      <nav class="hidden items-center space-x-8 md:flex">
        <RouterLink to="/" class="nav-link" active-class="text-white">Accueil</RouterLink>
        <RouterLink to="/boutique" class="nav-link" active-class="text-white">Boutique</RouterLink>
        <RouterLink to="/contact" class="nav-link" active-class="text-white">Contact</RouterLink>
      </nav>

      <div class="flex items-center space-x-6">
        <RouterLink to="/panier" class="group relative">
          <ShoppingBag class="h-6 w-6 text-zinc-300 transition-colors group-hover:text-yellow-500" />
          <span v-if="cartCount" class="cart-badge absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
            {{ cartCount }}
          </span>
        </RouterLink>
        <button class="md:hidden" @click="isMobileMenuOpen = !isMobileMenuOpen">
          <Menu class="h-6 w-6" />
        </button>
      </div>
    </div>

    <div v-if="isMobileMenuOpen" class="border-t border-zinc-800 bg-zinc-900 md:hidden">
      <div class="space-y-2 px-4 pb-6 pt-2">
        <RouterLink to="/" class="mobile-link" @click="isMobileMenuOpen = false">Accueil</RouterLink>
        <RouterLink to="/boutique" class="mobile-link" @click="isMobileMenuOpen = false">Boutique</RouterLink>
        <RouterLink to="/contact" class="mobile-link" @click="isMobileMenuOpen = false">Contact</RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { Menu, ShoppingBag } from "lucide-vue-next";
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { useShop } from "../store/shop";

const isMobileMenuOpen = ref(false);
const { cartCount } = useShop();
</script>
