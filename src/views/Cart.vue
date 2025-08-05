<template>
  <div class="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-8">
    <!-- Botón volver -->
    <button 
      @click="$router.back()" 
      class="mb-4 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded flex items-center gap-2">
      ⬅️ Volver
    </button>

    <h2 class="text-2xl font-bold text-gray-800 mb-6">🛍️ Tu Carrito</h2>

    <!-- Si el carrito está vacío -->
    <div v-if="cart.length === 0" class="text-center text-gray-500">
      <p>Tu carrito está vacío.</p>
      <router-link to="/" class="text-blue-600 hover:underline mt-4 inline-block">
        Seguir comprando
      </router-link>
    </div>

    <!-- Listado de productos -->
    <div v-else>
      <div v-for="item in cart" :key="item._id" 
        class="flex items-center justify-between border-b py-4">
        
        <div class="flex items-center gap-4">
          <img :src="item.image" alt="" class="w-20 h-20 object-cover rounded" />
          <div>
            <h3 class="text-lg font-semibold">{{ item.name }}</h3>
            <p class="text-gray-600">${{ item.price }}</p>
          </div>
        </div>

        <!-- Controles de cantidad -->
        <div class="flex items-center gap-2">
          <button @click="decrease(item._id)" 
            class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">-</button>
          <span class="text-lg font-medium">{{ item.quantity }}</span>
          <button @click="increase(item._id)" 
            class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">+</button>
        </div>

        <!-- Subtotal -->
        <p class="text-lg font-bold text-green-600">
          ${{ item.price * item.quantity }}
        </p>

        <!-- Botón eliminar -->
        <button @click="remove(item._id)" 
          class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
          🗑️
        </button>
      </div>

      <!-- Total -->
      <div class="flex justify-between items-center mt-6">
        <h3 class="text-xl font-bold">Total: ${{ total }}</h3>
      </div>

      <!-- Formulario de datos -->
      <form @submit.prevent="checkout" class="mt-6 space-y-4">
        <input v-model="customerName" type="text" placeholder="Nombre completo" required
          class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300">
        <input v-model="customerEmail" type="email" placeholder="Correo electrónico" required
          class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300">
        <input v-model="customerPhone" type="tel" placeholder="Teléfono" required
          class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300">

        <!-- Botón Mercado Pago -->
        <button type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg">
          💳 Pagar con Mercado Pago
        </button>

        <!-- Botón WhatsApp -->
        <button type="button" @click="orderByWhatsApp"
          class="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg mt-2">
          📲 Pedir por WhatsApp
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import { cartStore } from "../store/cartStore";
import api from "../services/api";

export default {
  data() {
    return {
      cartStore,
      customerName: "",
      customerEmail: "",
      customerPhone: ""
    };
  },
  computed: {
    cart() {
      return this.cartStore.cart;
    },
    total() {
      return this.cartStore.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    }
  },
  methods: {
    increase(id) {
      this.cartStore.increase(id);
    },
    decrease(id) {
      this.cartStore.decrease(id);
    },
    remove(id) {
      this.cartStore.remove(id);
    },
    async checkout() {
      if (!this.customerName || !this.customerEmail || !this.customerPhone) {
        alert("❌ Completa todos los campos antes de continuar");
        return;
      }

      const payload = {
        customerName: this.customerName,
        customerEmail: this.customerEmail,
        customerPhone: this.customerPhone,
        items: this.cart,
        total: this.total
      };

      try {
        const res = await api.post("/checkout", payload);
        window.location.href = res.data.init_point; // Redirige a Mercado Pago
      } catch (err) {
        console.error("❌ Error procesando el pago", err);
        alert("Error procesando la orden de pago");
      }
    },
    orderByWhatsApp() {
      if (!this.customerName || !this.customerPhone) {
        alert("❌ Debes ingresar tu nombre y teléfono");
        return;
      }

      const message = `
Hola, soy ${this.customerName}.
Quiero comprar:

${this.cart.map(i => `- ${i.name} x${i.quantity} ($${i.price * i.quantity})`).join("\n")}

📦 Total: $${this.total}

📞 Teléfono: ${this.customerPhone}
📧 Email: ${this.customerEmail || "No especificado"}
      `;

      const phone = "5493624283021"; // ☑️ Número de tu clienta con código de país
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

      window.open(url, "_blank");
    }
  }
};
</script>
