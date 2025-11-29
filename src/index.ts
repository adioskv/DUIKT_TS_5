// ===============================
// Крок 1. Базові типи товарів
// ===============================

// Базовий тип продукту
export type BaseProduct = {
  id: number;
  name: string;
  price: number;
  description?: string;
};

// Тип електроніки
export type Electronics = BaseProduct & {
  category: "electronics";
  brand: string;
  warrantyMonths: number;
};

// Тип одягу
export type Clothing = BaseProduct & {
  category: "clothing";
  size: string;
  material: string;
};

// Тип книг
export type Book = BaseProduct & {
  category: "book";
  author: string;
  pages: number;
};


// ===============================
// Крок 2. Generic функції
// ===============================

/**
 * Пошук товару за ID
 * @param products Масив товарів T
 * @param id ID товару
 * @returns Повертає знайдений товар або undefined
 */
export const findProduct = <T extends BaseProduct>(
  products: T[],
  id: number
): T | undefined => {
  return products.find((p) => p.id === id);
};

/**
 * Фільтрація товарів за максимальною ціною
 */
export const filterByPrice = <T extends BaseProduct>(
  products: T[],
  maxPrice: number
): T[] => {
  return products.filter((p) => p.price <= maxPrice);
};


// ===============================
// Крок 3. Кошик
// ===============================

export type CartItem<T> = {
  product: T;
  quantity: number;
};

/**
 * Додавання товару в кошик
 */
export const addToCart = <T extends BaseProduct>(
  cart: CartItem<T>[],
  product: T,
  quantity: number
): CartItem<T>[] => {
  if (!product || quantity <= 0) return cart;

  // Перевіряємо чи товар вже є в корзині
  const existing = cart.find((c) => c.product.id === product.id);

  if (existing) {
    existing.quantity += quantity;
    return [...cart];
  }

  return [...cart, { product, quantity }];
};

/**
 * Підрахунок загальної вартості кошика
 */
export const calculateTotal = <T extends BaseProduct>(
  cart: CartItem<T>[]
): number => {
  return cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
};


// ===============================
// Крок 4. Тестові дані
// ===============================

// Електроніка
const electronics: Electronics[] = [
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
const clothes: Clothing[] = [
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
const books: Book[] = [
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
const phone = findProduct(electronics, 1);
console.log("Знайдений товар:", phone);

// Фільтр за ціною
const cheapElectronics = filterByPrice(electronics, 30000);
console.log("Електроніка до 30000 грн:", cheapElectronics);

// Робота з кошиком
let cart: CartItem<BaseProduct>[] = [];

if (phone) {
  cart = addToCart(cart, phone, 2);
}

const cleanCoder = findProduct(books, 20);
if (cleanCoder) {
  cart = addToCart(cart, cleanCoder, 1);
}

console.log("Кошик:", cart);
console.log("Загальна сума:", calculateTotal(cart));
