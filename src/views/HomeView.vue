<template>
  <div>
    <section class="hero-pattern relative flex min-h-screen items-center justify-center pt-20">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
      <div class="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <p class="mb-4 font-display text-sm font-bold uppercase tracking-[0.3em] text-yellow-500">Nouvelle Collection 2024</p>
        <h1 class="mb-6 font-display text-5xl font-black uppercase leading-none md:text-7xl lg:text-9xl">
          Affirme<br>
          <span class="gold-gradient">Ton Physique</span>
        </h1>
        <p class="mx-auto mb-10 max-w-2xl text-lg font-light text-zinc-300 md:text-xl">
          La plupart des marques parlent de style. Vilain Garçon parle de vécu. C’est une marque née de la douleur des moqueries, mais transformée en force, en fierté et en identité. Elle ne cherche pas à “rendre les gens beaux”, elle leur dit : "Tu l’as toujours été, même quand on t’a fait croire le contraire."
        </p>
        <div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <RouterLink to="/boutique" class="gold-bg px-10 py-4 font-display text-lg font-bold uppercase tracking-wider text-black transition-transform hover:scale-105">
            Commander maintenant
          </RouterLink>
          <a href="#nouveautes" class="border-2 border-white px-10 py-4 font-display text-lg font-bold uppercase tracking-wider text-white transition-all hover:bg-white hover:text-black">
            Decouvrir
          </a>
        </div>
      </div>
    </section>

    <section class="bg-black py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="mb-12 text-center font-display text-3xl font-bold uppercase md:text-4xl">
          Nos <span class="gold-gradient">Categories</span>
        </h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <RouterLink v-for="category in categories" :key="category.slug" :to="`/boutique?cat=${category.slug}`" class="hover-lift group relative aspect-[4/5] overflow-hidden bg-zinc-900">
            <img :src="category.image" :alt="category.name" class="h-full w-full object-cover opacity-60 transition-opacity group-hover:opacity-40">
            <div class="absolute inset-0 flex flex-col justify-end p-8">
              <span class="mb-2 text-sm font-bold uppercase tracking-widest text-yellow-500">Collection</span>
              <h3 class="font-display text-3xl font-black uppercase">{{ category.name }}</h3>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section id="nouveautes" class="bg-zinc-950 py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 flex items-end justify-between">
          <div>
            <span class="text-sm font-bold uppercase tracking-widest text-yellow-500">Nouveau</span>
            <h2 class="mt-2 font-display text-3xl font-bold uppercase md:text-4xl">Nouveautes</h2>
          </div>
          <RouterLink to="/boutique" class="hidden text-zinc-400 transition-colors hover:text-yellow-500 sm:flex">
            Voir tout
          </RouterLink>
        </div>
        <div class="grid grid-cols-2 gap-6 md:grid-cols-4">
          <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <section class="relative overflow-hidden bg-black py-20">
      <div class="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-16 text-center">
          <span class="text-sm font-bold uppercase tracking-widest text-yellow-500">Populaire</span>
          <h2 class="mt-2 font-display text-3xl font-bold uppercase md:text-4xl">Meilleures Ventes</h2>
        </div>
        <div class="grid grid-cols-2 gap-6 md:grid-cols-4">
          <ProductCard v-for="product in bestsellers" :key="product.id" :product="product" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import ProductCard from "../components/ProductCard.vue";
import { products } from "../data/products";

const categories = [
    { slug: "TEE SHIRT", name: "Tee-Shirt", image: "/image1.jpeg" },
    { slug: "PULL", name: "Pulls", image: "/image3.jpeg" },
    { slug: "CHAPEAUX", name: "Chapeaux", image: "/image6.webp" },
    { slug: "CHAUSSETTES", name: "Chaussettes", image: "/image1.jpeg" },
    { slug: "MANCHES LONGUES", name: "Manches Longues", image: "/image7.webp" },
    { slug: "COMPLET PULL", name: "Complet Pull", image: "/image1.jpeg" },
];

const featuredProducts = computed(() => products.filter((product) => product.featured).slice(0, 4));
const bestsellers = computed(() => products.filter((product) => product.bestseller).slice(0, 4));
</script>
