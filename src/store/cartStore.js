import { reactive } from "vue";

export const cartStore = reactive({
  cart: JSON.parse(localStorage.getItem("cart")) || [],

  add(product) {
    const item = this.cart.find((p) => p._id === product._id);
    if (item) {
      item.quantity++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
    this.save();
  },

  remove(id) {
    this.cart = this.cart.filter((p) => p._id !== id);
    this.save();
  },

  increase(id) {
    const item = this.cart.find((p) => p._id === id);
    if (item) {
      item.quantity++;
      this.save();
    }
  },

  decrease(id) {
    const item = this.cart.find((p) => p._id === id);
    if (item && item.quantity > 1) {
      item.quantity--;
    } else {
      this.remove(id);
    }
    this.save();
  },

  save() {
    localStorage.setItem("cart", JSON.stringify(this.cart));
  },

  clear() {
    this.cart = [];
    this.save();
  }
});
