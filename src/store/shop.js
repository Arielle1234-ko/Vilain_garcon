import { computed, reactive, watch } from "vue";
import { getProductById, products } from "../data/products";

const STORAGE_KEY = "vilain_garcon_cart";

function readCart() {
    if (typeof window === "undefined") return [];
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = JSON.parse(raw || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

const state = reactive({
    products,
    cart: readCart(),
});

watch(
    () => state.cart,
    (cart) => {
        if (typeof window !== "undefined") {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        }
    },
    { deep: true },
);

const cartDetails = computed(() =>
    state.cart
        .map((item) => {
            const product = getProductById(item.productId);
            return product ? { ...item, product } : null;
        })
        .filter(Boolean),
);

const cartCount = computed(() => state.cart.reduce((total, item) => total + item.quantity, 0));
const subtotal = computed(() => cartDetails.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0));
const tax = computed(() => Math.round(subtotal.value * 0.2));
const total = computed(() => subtotal.value + tax.value);

export function useShop() {
    function addToCart(productId, quantity = 1, size = null) {
        const existingItem = state.cart.find((item) => item.productId === productId && item.size === size);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            state.cart.push({ productId, quantity, size });
        }
    }

    function updateCartItem(productId, size, delta) {
        const item = state.cart.find((entry) => entry.productId === productId && entry.size === size);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId, size);
        }
    }

    function removeFromCart(productId, size) {
        state.cart = state.cart.filter((item) => !(item.productId === productId && item.size === size));
    }

    function checkout() {
        state.cart = [];
    }

    return {
        products: state.products,
        cart: state.cart,
        cartCount,
        cartDetails,
        subtotal,
        tax,
        total,
        addToCart,
        updateCartItem,
        removeFromCart,
        checkout,
    };
}
