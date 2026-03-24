<template>
  <section v-if="product" class="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
    <div class="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
      <div class="space-y-4">
        <div class="relative aspect-square overflow-hidden rounded-lg bg-zinc-900">
          <img :src="selectedImage" :alt="product.name" class="h-full w-full object-cover" />
          <div class="absolute left-4 top-4">
            <span class="bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">{{ product.badge }}</span>
          </div>
        </div>
        <div class="grid grid-cols-4 gap-4">
          <button
            v-for="(image, index) in product.gallery"
            :key="`${image}-${index}`"
            class="overflow-hidden rounded-lg border-2 bg-zinc-900"
            :class="selectedImage === image ? 'border-yellow-500' : 'border-transparent opacity-60'"
            @click="selectedImage = image"
          >
            <img :src="image" :alt="product.name" class="aspect-square h-full w-full object-cover" />
          </button>
        </div>
      </div>

      <div class="flex flex-col justify-center">
        <div class="mb-6">
          <span class="text-sm font-bold uppercase tracking-widest text-yellow-500">{{ product.categoryLabel }}</span>
          <h1 class="mt-2 mb-4 font-display text-4xl font-black uppercase md:text-5xl">{{ product.name }}</h1>
          <div class="mb-4 flex flex-wrap items-center gap-4">
            <span class="gold-gradient font-display text-3xl font-bold">{{ formatPrice(product.price) }}</span>
            <span class="text-sm text-zinc-400">(128 avis)</span>
          </div>
          <p class="text-lg leading-relaxed text-zinc-400">{{ product.description }}</p>
        </div>

        <div class="mb-8">
          <h3 class="mb-4 font-display font-bold uppercase tracking-wider">Taille</h3>
          <div class="flex flex-wrap gap-3">
            <button
              v-for="size in sizes"
              :key="size"
              class="size-btn h-12 w-12 rounded-lg border border-zinc-700 font-bold text-zinc-300"
              :class="{ active: selectedSize === size }"
              @click="selectedSize = size"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <div class="mb-8 flex flex-col gap-4 sm:flex-row">
          <div class="flex items-center rounded-lg border border-zinc-700">
            <button class="px-4 py-3 transition-colors hover:bg-zinc-900" @click="quantity = Math.max(1, quantity - 1)">-</button>
            <span class="min-w-[3rem] px-4 py-3 text-center font-bold">{{ quantity }}</span>
            <button class="px-4 py-3 transition-colors hover:bg-zinc-900" @click="quantity += 1">+</button>
          </div>
          <button class="gold-bg flex-1 rounded-lg px-8 py-4 font-display text-lg font-bold uppercase tracking-wider text-black transition-transform hover:scale-105" @click="handleAddToCart">
            Ajouter au panier
          </button>
        </div>

        <div class="grid grid-cols-3 gap-4 border-t border-zinc-800 py-6">
          <div class="text-center text-xs uppercase text-zinc-400">Livraison gratuite<br>des 80 000 F CFA</div>
          <div class="text-center text-xs uppercase text-zinc-400">Qualite<br>premium</div>
          <div class="text-center text-xs uppercase text-zinc-400">Retours<br>30 jours</div>
        </div>
      </div>
    </div>

    <div class="mt-24">
      <h2 class="mb-8 text-center font-display text-2xl font-bold uppercase">
        Tu pourrais aussi <span class="gold-gradient">Aimer</span>
      </h2>
      <div class="grid grid-cols-2 gap-6 md:grid-cols-4">
        <ProductCard v-for="item in relatedProducts" :key="item.id" :product="item" />
      </div>
    </div>
  </section>

  <section v-else class="mx-auto max-w-7xl px-4 pt-32 pb-24 text-center sm:px-6 lg:px-8">
    <h1 class="font-display text-4xl font-black uppercase">Produit introuvable</h1>
    <RouterLink to="/boutique" class="mt-8 inline-block text-yellow-500">Retour a la boutique</RouterLink>
  </section>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { RouterLink } from "vue-router";
import ProductCard from "../components/ProductCard.vue";
import { getProductById, products } from "../data/products";
import { useShop } from "../store/shop";
import { formatPrice } from "../utils/format";

const props = defineProps({
    id: {
        type: [String, Number],
        required: true,
    },
});

const { addToCart } = useShop();
const product = computed(() => getProductById(props.id));
const selectedImage = ref("");
const selectedSize = ref("");
const quantity = ref(1);

const sizes = computed(() => product.value?.category === "Tee-Shirt" ? ["40", "41", "42", "43", "44", "45"] : ["S", "M", "L", "XL"]);

const relatedProducts = computed(() => {
    if (!product.value) return [];
    return products.filter((item) => item.category === product.value.category && item.id !== product.value.id).slice(0, 4);
});

watch(
    product,
    (value) => {
        if (!value) return;
        selectedImage.value = value.gallery[0];
        selectedSize.value = value.category === "Tee-Shirt" ? "41" : "M";
        quantity.value = 1;
    },
    { immediate: true },
);

function handleAddToCart() {
    if (!product.value) return;
    addToCart(product.value.id, quantity.value, selectedSize.value);
    window.alert("Produit ajoute au panier.");
}
</script>
