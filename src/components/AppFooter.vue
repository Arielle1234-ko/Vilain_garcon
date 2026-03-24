<template>
  <footer class="border-t border-zinc-900 bg-black pb-8 pt-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
        <div class="md:col-span-2">
          <span class="font-display text-3xl font-black">VG</span>
          <p class="mt-4 max-w-sm text-zinc-400">
            Vilain Garcon, streetwear premium pour les esprits libres. Qualite, attitude et pieces fortes.
          </p>
        </div>

        <div>
          <h4 class="mb-4 font-display font-bold uppercase tracking-wider">Boutique</h4>
          <ul class="space-y-2 text-zinc-400">
            <li><RouterLink to="/boutique" class="transition-colors hover:text-yellow-500">Nouveautes</RouterLink></li>
            <li><RouterLink to="/boutique" class="transition-colors hover:text-yellow-500">Meilleures ventes</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="mb-4 font-display font-bold uppercase tracking-wider">Aide</h4>
          <ul class="space-y-2 text-zinc-400">
            <li><RouterLink to="/contact" class="transition-colors hover:text-yellow-500">Contact</RouterLink></li>
            <li><a href="#" class="transition-colors hover:text-yellow-500">Livraison</a></li>
            <li><a href="#" class="transition-colors hover:text-yellow-500">Retours</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-zinc-900 pt-8 text-center text-sm text-zinc-500">
        &copy; 2026 Vilain Garcon. Tous droits reserves.
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
