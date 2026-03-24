<template>
  <section class="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <div class="pb-12">
        <h1 class="mb-4 text-center font-display text-4xl font-black uppercase md:text-6xl">
          Notre <span class="gold-gradient">Boutique</span>
        </h1>
        <p class="mx-auto max-w-2xl text-center text-zinc-400">
          Decouvre notre selection de pieces premium. Qualite superieure, designs uniques, attitude garantie.
        </p>
      </div>

      <div class="sticky top-20 z-40 mb-8 border-b border-zinc-800 bg-black/95 py-4">
        <div class="flex flex-wrap justify-center gap-3">
          <button
            v-for="option in filters"
            :key="option.value"
            class="filter-btn rounded-full border border-zinc-700 px-6 py-2 text-sm font-medium uppercase tracking-wider transition-all hover:border-yellow-500"
            :class="selectedFilter === option.value ? 'active text-black' : 'text-zinc-300'"
            @click="setFilter(option.value)"
          >
            {{ option.label }}
          </button>
        </div>
      </div>

      <div v-if="filteredProducts.length" class="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
      </div>

      <div v-else class="py-20 text-center">
        <p class="text-lg text-zinc-400">Aucun produit trouve dans cette categorie.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import ProductCard from "../components/ProductCard.vue";
import { products } from "../data/products";

const route = useRoute();
const router = useRouter();

const filters = [
    { value: "all", label: "Tout" },
    { value: "Tee-Shirt", label: "Tee-Shirt" },
    { value: "Pulls", label: "Pulls" },
    { value: "Chapeaux", label: "Chapeaux" },
    { value: "Manches Longues", label: "Manches Longues" },
    { value: "Complet Pull", label: "Complet Pull" },
    { value: "Chaussettes", label: "Chaussettes" },

];

const selectedFilter = computed(() => route.query.cat || "all");
const filteredProducts = computed(() => selectedFilter.value === "all" ? products : products.filter((product) => product.category === selectedFilter.value));

function setFilter(filter) {
    router.replace({
        path: "/boutique",
        query: filter === "all" ? {} : { cat: filter },
    });
}

watch(
    () => route.query.cat,
    (value) => {
        if (value && !filters.find((filter) => filter.value === value)) {
            router.replace("/boutique");
        }
    },
    { immediate: true },
);
</script>
