<template>
  <aside class="cart">
    <h2>Carrito</h2>
    <div v-if="cart.length === 0">
      <p>Tu carrito está vacío</p>
    </div>
    <ul v-else>
      <li v-for="(item, index) in cart" :key="index">
        {{ item.name }} - ${{ item.price }} x {{ item.quantity }}
      </li>
    </ul>
    <p v-if="cart.length">Total: ${{ total }}</p>
    <button @click="checkout" v-if="cart.length > 0">💳 Finalizar compra</button>
  </aside>
</template>

<script>
import api from '../services/api'

export default {
  props: {
    cart: { type: Array, required: true }
  },
  computed: {
    total() {
      return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    }
  },
  methods: {
  async checkout() {
  const name = prompt("Ingresa tu nombre");
  const email = prompt("Ingresa tu email");

  if (!name || !email) {
    alert("❌ Nombre y email son requeridos");
    return;
  }

  const payload = {
    customerName: name,
    customerEmail: email,
    items: this.cart,
    total: this.total
  };

  console.log("🛒 Payload enviado al backend:", payload);

  try {
    const res = await api.post('/checkout', payload);
    window.location.href = res.data.init_point;
  } catch (err) {
    console.error(err);
    alert("❌ Error procesando la orden de pago");
  }

    }
  }
}
</script>
