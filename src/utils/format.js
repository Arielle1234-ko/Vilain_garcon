export function formatPrice(amount) {
    return `${new Intl.NumberFormat("fr-FR", {
        maximumFractionDigits: 0,
    }).format(amount)} F CFA`;
}
