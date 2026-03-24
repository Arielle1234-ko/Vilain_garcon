<template>
  <section class="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 pt-24 text-center">
    <p class="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-yellow-500">404</p>
    <h1 class="mb-4 font-display text-4xl font-black uppercase md:text-6xl">Page introuvable</h1>
    <p class="mb-8 text-zinc-400">La page que tu cherches n'existe pas ou a ete deplacee.</p>
    <RouterLink to="/" class="gold-bg px-8 py-4 font-display font-bold uppercase tracking-wider text-black">
      Retour a l'accueil
    </RouterLink>
  </section>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
