"use strict";
// ===============================
// Крок 1. Базові типи товарів
// ===============================
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTotal = exports.addToCart = exports.filterByPrice = exports.findProduct = void 0;
// ===============================
// Крок 2. Generic функції
// ===============================
/**
 * Пошук товару за ID
 * @param products Масив товарів T
 * @param id ID товару
 * @returns Повертає знайдений товар або undefined
 */
const findProduct = (products, id) => {
    return products.find((p) => p.id === id);
};
exports.findProduct = findProduct;
/**
 * Фільтрація товарів за максимальною ціною
 */
const filterByPrice = (products, maxPrice) => {
    return products.filter((p) => p.price <= maxPrice);
};
exports.filterByPrice = filterByPrice;
/**
 * Додавання товару в кошик
 */
const addToCart = (cart, product, quantity) => {
    if (!product || quantity <= 0)
        return cart;
    // Перевіряємо чи товар вже є в корзині
    const existing = cart.find((c) => c.product.id === product.id);
    if (existing) {
        existing.quantity += quantity;
        return [...cart];
    }
    return [...cart, { product, quantity }];
};
exports.addToCart = addToCart;
/**
 * Підрахунок загальної вартості кошика
 */
const calculateTotal = (cart) => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};
exports.calculateTotal = calculateTotal;
// ===============================
// Крок 4. Тестові дані
// ===============================
// Електроніка
const electronics = [
    {
        id: 1,
        name: "iPhone 14",
        price: 35000,
        category: "electronics",
        brand: "Apple",
        warrantyMonths: 24,
    },
    {
        id: 2,
        name: "Ноутбук Lenovo",
        price: 27000,
        category: "electronics",
        brand: "Lenovo",
        warrantyMonths: 12,
    },
];
// Одяг
const clothes = [
    {
        id: 10,
        name: "Куртка зимова",
        price: 3200,
        category: "clothing",
        size: "L",
        material: "cotton",
    },
];
// Книги
const books = [
    {
        id: 20,
        name: "The Clean Coder",
        price: 850,
        category: "book",
        author: "Robert Martin",
        pages: 220,
    },
];
// ===============================
// ДЕМОНСТРАЦІЯ РОБОТИ
// ===============================
// Пошук товару
const phone = (0, exports.findProduct)(electronics, 1);
console.log("Знайдений товар:", phone);
// Фільтр за ціною
const cheapElectronics = (0, exports.filterByPrice)(electronics, 30000);
console.log("Електроніка до 30000 грн:", cheapElectronics);
// Робота з кошиком
let cart = [];
if (phone) {
    cart = (0, exports.addToCart)(cart, phone, 2);
}
const cleanCoder = (0, exports.findProduct)(books, 20);
if (cleanCoder) {
    cart = (0, exports.addToCart)(cart, cleanCoder, 1);
}
console.log("Кошик:", cart);
console.log("Загальна сума:", (0, exports.calculateTotal)(cart));
