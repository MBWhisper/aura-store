import { create } from 'zustand';

const useCartStore = create((set) => ({
  cart: [],
  total: 0,
  notification: null,

  showNotification: (msg) => {
    set({ notification: msg });
    setTimeout(() => set({ notification: null }), 3000);
  },

  addToCart: (product) => set((state) => {
    const existingIndex = state.cart.findIndex(item => item.id === product.id);
    let updatedCart = [...state.cart];

    if (existingIndex >= 0) {
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart.push({ ...product, quantity: 1 });
    }

    return { 
      cart: updatedCart, 
      total: state.total + product.price,
      notification: `تمت إضافة ${product.name} بنجاح ✅`
    };
  }),

  removeFromCart: (productId) => set((state) => {
    const itemToRemove = state.cart.find(item => item.id === productId);
    if (!itemToRemove) return state;

    const updatedCart = state.cart.filter(item => item.id !== productId);
    return { 
      cart: updatedCart, 
      total: state.total - (itemToRemove.price * itemToRemove.quantity) 
    };
  }),

  updateQuantity: (id, amount) => set((state) => {
    let updatedCart = [...state.cart];
    const itemIndex = updatedCart.findIndex(i => i.id === id);
    if (itemIndex === -1) return state;

    const item = updatedCart[itemIndex];
    if (amount === -1 && item.quantity === 1) {
      updatedCart.splice(itemIndex, 1);
      return { cart: updatedCart, total: state.total - item.price };
    }

    updatedCart[itemIndex].quantity += amount;
    return { cart: updatedCart, total: state.total + (item.price * amount) };
  }),

  clearCart: () => set({ cart: [], total: 0 }),
}));

export default useCartStore;
