/* Shared data layer for website + dashboard (same browser / same origin).
   Later you can swap these functions to call a real backend / Google Sheet / n8n. */

const KEYS = { menu: "bl_menu", orders: "bl_orders", chats: "bl_chats" };

export const STATUSES = ["Pending", "Confirmed", "Preparing", "Ready", "Delivered", "Cancelled"];

export const defaultMenu = [
  { id: "m1", name: "Chicken Biryani", price: 220, category: "Rice", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlcZfCvrFuvfEfLY3dB5IeWTFEjh7fccNWR774Qj-9JQ&s=10" },
  { id: "m2", name: "Parotta & Curry", price: 180, category: "Main", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6C_uAgtS6YYLpA2FNOi3HyT1LzbJPjKlHj2zK96_evw&s=10" },
  { id: "m3", name: "Chicken Noodles", price: 200, category: "Chinese", available: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=600&auto=format&fit=crop" },
  { id: "m4", name: "Chicken Fried Rice", price: 180, category: "Chinese", available: true, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format&fit=crop" },
  { id: "m5", name: "Fried Chicken", price: 250, category: "Starters", available: true, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop" },
  { id: "m6", name: "Fish Fry", price: 220, category: "Starters", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_qW9OZ60M28BAyzahjDUwIYa_eosSGRMORYbxwXFAvg&s=10" },
  { id: "m7", name: "Chicken 65", price: 190, category: "Starters", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCLCMBqpPbGixWKafeh4aLsKpnUUGImPgc4YpeLwtTog&s=10" },
  { id: "m8", name: "Pepper Chicken", price: 240, category: "Starters", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQclWu1CDRDyXVmJh_2xcZGywXdOhspWh6JNECZIjaOlg&s=10" },
  { id: "m9", name: "Idly", price: 40, category: "Tiffin", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrDci4l4-svzQZVY6QB9_OSvr7dsOxgnB1BfcmQhPvCg&s=10" },
  { id: "m10", name: "Dosa", price: 60, category: "Tiffin", available: true, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600&auto=format&fit=crop" },
  { id: "m11", name: "Poori", price: 70, category: "Tiffin", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTNfwW8yjaRY0upeoJjTddXDb3jL2UQaRJceBH-jaxMg&s=10" },
  { id: "m12", name: "Masala Dosa", price: 90, category: "Tiffin", available: true, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVUSi3kv3y-BQuISrIOzKczhNy7MnttCQIJbQoV8kEWQ&s=10" }
];

function read(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Storage error", e);
  }
}

const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------- menu ---------- */
// old saved menus (without photos) get the default photo by id
export const getMenu = () => {
  const saved = read(KEYS.menu, null);
  if (!saved) return defaultMenu;
  return saved.map((m) => ({
    ...m,
    image: m.image ?? defaultMenu.find((d) => d.id === m.id)?.image ?? ""
  }));
};
export const saveMenu = (menu) => write(KEYS.menu, menu);

/* ---------- orders ---------- */
export const getOrders = () => read(KEYS.orders, []);

export function addOrder(order) {
  const orders = getOrders();
  const saved = {
    ...order,
    id: "BL" + String(orders.length + 1001),
    createdAt: new Date().toISOString()
  };
  orders.unshift(saved);
  write(KEYS.orders, orders);
  return saved;
}

export function updateOrderStatus(id, status) {
  const orders = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
  write(KEYS.orders, orders);
}

/* ---------- conversations ---------- */
export const getChats = () => read(KEYS.chats, []);

export function startChat() {
  const chats = getChats();
  const chat = {
    id: uid("c"),
    startedAt: new Date().toISOString(),
    customer: "Unknown",
    outcome: "In progress",
    messages: []
  };
  chats.unshift(chat);
  write(KEYS.chats, chats.slice(0, 100));
  return chat.id;
}

function patchChat(id, fn) {
  if (!id) return;
  const chats = getChats();
  const chat = chats.find((c) => c.id === id);
  if (!chat) return;
  fn(chat);
  write(KEYS.chats, chats);
}

export const logChat = (id, role, text) =>
  patchChat(id, (c) => c.messages.push({ role, text, time: new Date().toISOString() }));

export const updateChat = (id, patch) => patchChat(id, (c) => Object.assign(c, patch));

export function resetAll() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}