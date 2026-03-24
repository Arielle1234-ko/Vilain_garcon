<template>
  <section class="mx-auto min-h-screen max-w-7xl px-4 pt-32 pb-16 sm:px-6 lg:px-8">
    <h1 class="mb-8 text-center font-display text-4xl font-black uppercase md:text-5xl">
      Ton <span class="gold-gradient">Panier</span>
    </h1>

    <div class="grid grid-cols-1 gap-12 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <div v-if="cartDetails.length" class="space-y-6">
          <article v-for="item in cartDetails" :key="`${item.product.id}-${item.size}`" class="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <div class="flex flex-col gap-5 sm:flex-row">
              <img :src="item.product.image" :alt="item.product.name" class="h-40 w-full rounded-xl object-cover sm:h-36 sm:w-36" />
              <div class="flex flex-1 flex-col justify-between gap-4">
                <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p class="mb-2 text-xs uppercase tracking-[0.3em] text-yellow-500">{{ item.product.categoryLabel }}</p>
                    <h3 class="font-display text-xl font-bold uppercase">{{ item.product.name }}</h3>
                    <p class="mt-2 text-zinc-400">Taille: {{ item.size || "Unique" }}</p>
                  </div>
                  <p class="font-display text-2xl font-black">{{ formatPrice(item.product.price * item.quantity) }}</p>
                </div>
                <div class="flex items-center justify-between gap-4">
                  <div class="flex items-center overflow-hidden rounded-lg border border-zinc-700">
                    <button class="px-4 py-2 transition-colors hover:bg-zinc-800" @click="updateCartItem(item.product.id, item.size, -1)">-</button>
                    <span class="min-w-[3rem] px-4 py-2 text-center">{{ item.quantity }}</span>
                    <button class="px-4 py-2 transition-colors hover:bg-zinc-800" @click="updateCartItem(item.product.id, item.size, 1)">+</button>
                  </div>
                  <button class="text-sm uppercase tracking-wider text-zinc-500 transition-colors hover:text-red-400" @click="removeFromCart(item.product.id, item.size)">
                    Retirer
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div v-else class="py-20 text-center">
          <h2 class="mb-4 font-display text-2xl font-bold">Ton panier est vide</h2>
          <p class="mb-8 text-zinc-400">Decouvre nos produits et trouve ton style.</p>
          <RouterLink to="/boutique" class="gold-bg inline-block rounded-lg px-8 py-4 font-display font-bold uppercase tracking-wider text-black transition-transform hover:scale-105">
            Continuer les achats
          </RouterLink>
        </div>
      </div>

      <div class="lg:col-span-1">
        <div class="sticky top-24 rounded-2xl bg-zinc-900 p-6">
          <h2 class="mb-6 font-display text-xl font-bold uppercase">Recapitulatif</h2>
          <div class="mb-6 space-y-4">
            <div class="flex justify-between text-zinc-400">
              <span>Sous-total</span>
              <span>{{ formatPrice(subtotal) }}</span>
            </div>
            <div class="flex justify-between text-zinc-400">
              <span>Livraison</span>
              <span>Gratuit</span>
            </div>
            <div class="flex justify-between text-zinc-400">
              <span>Taxes</span>
              <span>{{ formatPrice(tax) }}</span>
            </div>
          </div>
          <div class="mb-6 border-t border-zinc-800 pt-4">
            <div class="flex items-center justify-between">
              <span class="font-display text-lg font-bold uppercase">Total</span>
              <span class="gold-gradient font-display text-2xl font-black">{{ formatPrice(total) }}</span>
            </div>
          </div>
          <button class="gold-bg w-full rounded-lg py-4 font-display font-bold uppercase tracking-wider text-black transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50" :disabled="!cartDetails.length" @click="handleCheckout">
            Commander
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { useShop } from "../store/shop";
import { formatPrice } from "../utils/format";

const { cartDetails, subtotal, tax, total, updateCartItem, removeFromCart, checkout } = useShop();

function handleCheckout() {
    checkout();
    window.alert("Commande confirmee. Merci pour votre confiance.");
}
</script>
