import { createRouter, createWebHistory } from "vue-router";
import CartView from "../views/CartView.vue";
import ContactView from "../views/ContactView.vue";
import HomeView from "../views/HomeView.vue";
import NotFoundView from "../views/NotFoundView.vue";
import ProductView from "../views/ProductView.vue";
import ShopView from "../views/ShopView.vue";

export default createRouter({
    history: createWebHistory(),
    scrollBehavior() {
        return { top: 0 };
    },
    routes: [
        { path: "/", component: HomeView },
        { path: "/boutique", component: ShopView },
        { path: "/produit/:id", component: ProductView, props: true },
        { path: "/panier", component: CartView },
        { path: "/contact", component: ContactView },
        { path: "/:pathMatch(.*)*", component: NotFoundView },
    ],
});
