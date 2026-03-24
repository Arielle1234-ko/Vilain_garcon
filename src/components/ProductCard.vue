<template>
  <article class="product-card group overflow-hidden border border-zinc-800 bg-zinc-900/70 transition-all duration-300 hover:border-yellow-500/50">
    <RouterLink :to="`/produit/${product.id}`" class="block">
      <div class="aspect-[4/5] overflow-hidden bg-zinc-950">
        <img :src="product.image" :alt="product.name" class="product-image h-full w-full object-cover" />
      </div>
    </RouterLink>
    <div class="p-4 sm:p-5">
      <div class="mb-3 flex items-start justify-between gap-3">
        <div>
          <p class="mb-2 text-[11px] uppercase tracking-[0.3em] text-yellow-500">{{ product.categoryLabel }}</p>
          <RouterLink :to="`/produit/${product.id}`" class="font-display text-sm font-bold uppercase transition-colors group-hover:text-yellow-500 sm:text-base">
            {{ product.name }}
          </RouterLink>
        </div>
        <span class="whitespace-nowrap text-xs text-zinc-500">{{ product.badge }}</span>
      </div>
      <div class="flex items-center justify-between gap-3">
        <span class="font-display text-lg font-black">{{ formatPrice(product.price) }}</span>
        <button class="gold-bg px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition-transform hover:scale-105 sm:text-sm" @click="quickAdd">
          Ajouter
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { useShop } from "../store/shop";
import { formatPrice } from "../utils/format";

const props = defineProps({
    product: {
        type: Object,
        required: true,
    },
});

const { addToCart } = useShop();

function quickAdd() {
    const defaultSize = props.product.category === "Tee-Shirt" ? "42" : "M";
    addToCart(props.product.id, 1, defaultSize);
}
</script>
