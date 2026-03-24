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
        <form ref="formRef" class="space-y-6" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <input v-model="form.firstName" name="firstName" type="text" required class="input-field w-full rounded-lg px-4 py-3 text-white" placeholder="Prenom" />
            <input v-model="form.lastName" name="lastName" type="text" required class="input-field w-full rounded-lg px-4 py-3 text-white" placeholder="Nom" />
          </div>

          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <input v-model="form.email" name="email" type="email" required class="input-field w-full rounded-lg px-4 py-3 text-white" placeholder="Email" />
            <input v-model="form.tel" name="tel" type="tel" required class="input-field w-full rounded-lg px-4 py-3 text-white" placeholder="Telephone" />
          </div>

          <select v-model="form.service" name="service" required class="input-field w-full rounded-lg bg-transparent px-4 py-3 text-white">
            <option disabled value="" class="bg-zinc-900">Choisir un service</option>
            <option value="Commande" class="bg-zinc-900">Commande</option>
            <option value="Produit" class="bg-zinc-900">Produit</option>
            <option value="Retour ou echange" class="bg-zinc-900">Retour ou echange</option>
            <option value="Collaboration" class="bg-zinc-900">Collaboration</option>
          </select>

          <textarea v-model="form.message" name="message" rows="6" required class="input-field w-full resize-none rounded-lg px-4 py-3 text-white" placeholder="Dis-nous comment on peut t'aider."></textarea>

          <button type="submit" :disabled="isSubmitting" class="gold-bg w-full px-8 py-4 font-display font-bold uppercase tracking-wider text-black transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60">
            {{ isSubmitting ? "Envoi..." : "Envoyer" }}
          </button>

          <p v-if="statusMessage" :class="isError ? 'text-red-400' : 'text-green-400'" class="text-sm">
            {{ statusMessage }}
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import emailjs from "@emailjs/browser";
import { reactive, ref } from "vue";

const cards = [
    { title: "Email", description: "Pour les commandes, produits et retours.", value: "contact@vilaingarcon.com" },
    { title: "Telephone", description: "Du lundi au vendredi, 9h a 18h.", value: "+225 07 11 26 56 63" },
    { title: "Showroom", description: "Sur rendez-vous uniquement.", value: "Abidjan, Cote d'Ivoire" },
];

const form = reactive({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
    service: "",
    message: "",
});

const formRef = ref(null);
const isSubmitting = ref(false);
const statusMessage = ref("");
const isError = ref(false);

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

async function handleSubmit() {
    if (!serviceId || !templateId || !publicKey) {
        isError.value = true;
        statusMessage.value = "Configuration EmailJS manquante. Ajoute les variables VITE_EMAILJS dans ton fichier .env.";
        return;
    }

    if (!formRef.value) {
        isError.value = true;
        statusMessage.value = "Le formulaire est introuvable.";
        return;
    }

    isSubmitting.value = true;
    isError.value = false;
    statusMessage.value = "";

    try {
        await emailjs.sendForm(serviceId, templateId, formRef.value, {
            publicKey,
        });

        statusMessage.value = "Message envoye. Notre equipe vous recontacte rapidement.";
        form.firstName = "";
        form.lastName = "";
        form.email = "";
        form.tel = "";
        form.service = "";
        form.message = "";
    } catch (error) {
        isError.value = true;
        statusMessage.value = "L'envoi a echoue. Verifie tes identifiants EmailJS et ton template.";
        console.error("EmailJS error:", error);
    } finally {
        isSubmitting.value = false;
    }
}

/*
Template EmailJS attendu:
Prenom : {{firstName}}
Nom : {{lastName}}
Email : {{email}}
Telephone : {{tel}}
Service : {{service}}
Message :
{{message}}
*/
</script>
