<template>
  <section class="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
    <div class="mb-16 text-center">
      <p class="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-yellow-500">Support</p>
      <h1 class="mb-4 font-display text-4xl font-black uppercase md:text-6xl">
        Contacte <span class="gold-gradient">Notre Equipe</span>
      </h1>
      <p class="mx-auto max-w-2xl text-lg text-zinc-400">
        Une question sur une commande, un produit ou une collaboration ? Ecris-nous et nous revenons vers toi sous 24h ouvrables.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-10 lg:grid-cols-2">
      <div class="space-y-6">
        <div v-for="card in cards" :key="card.title" class="hover-lift rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
          <h2 class="mb-2 font-display text-xl font-bold uppercase">{{ card.title }}</h2>
          <p class="mb-2 text-zinc-400">{{ card.description }}</p>
          <p class="font-medium text-yellow-500">{{ card.value }}</p>
        </div>
      </div>

      <div class="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h2 class="mb-6 font-display text-2xl font-bold uppercase">Envoyer un message</h2>
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <input v-model="form.firstName" type="text" required class="input-field w-full rounded-lg px-4 py-3 text-white" placeholder="Prenom" />
            <input v-model="form.lastName" type="text" required class="input-field w-full rounded-lg px-4 py-3 text-white" placeholder="Nom" />
          </div>
          <input v-model="form.email" type="email" required class="input-field w-full rounded-lg px-4 py-3 text-white" placeholder="Email" />
          <select v-model="form.subject" required class="input-field w-full rounded-lg bg-transparent px-4 py-3 text-white">
            <option disabled value="" class="bg-zinc-900">Choisir un sujet</option>
            <option value="order" class="bg-zinc-900">Question sur une commande</option>
            <option value="product" class="bg-zinc-900">Question sur un produit</option>
            <option value="return" class="bg-zinc-900">Retour ou echange</option>
            <option value="partner" class="bg-zinc-900">Collaboration</option>
          </select>
          <textarea v-model="form.message" rows="6" required class="input-field w-full resize-none rounded-lg px-4 py-3 text-white" placeholder="Dis-nous comment on peut t'aider."></textarea>
          <button type="submit" class="gold-bg w-full px-8 py-4 font-display font-bold uppercase tracking-wider text-black transition-transform hover:scale-[1.01]">
            Envoyer
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from "vue";

const cards = [
    { title: "Email", description: "Pour les commandes, produits et retours.", value: "contact@vilaingarcon.com" },
    { title: "Telephone", description: "Du lundi au vendredi, 9h a 18h.", value: "+33 1 23 45 67 89" },
    { title: "Showroom", description: "Sur rendez-vous uniquement.", value: "12 Rue du Streetwear, 75011 Paris" },
];

const form = reactive({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
});

function handleSubmit() {
    form.firstName = "";
    form.lastName = "";
    form.email = "";
    form.subject = "";
    form.message = "";
    window.alert("Message envoye. Notre equipe vous recontacte rapidement.");
}
</script>
