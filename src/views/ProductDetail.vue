<template>
  <div class="bg-gray-50 min-h-screen">
  

    <!-- DETALLE DEL PRODUCTO -->
    <div class="max-w-6xl mx-auto px-6 py-12">
      <div v-if="product" class="grid md:grid-cols-2 gap-10 bg-white shadow-lg rounded-lg p-8">
        
        <!-- Imagen -->
        <div class="flex justify-center">
          <img :src="product.image" :alt="product.name" class="w-full max-h-96 object-contain rounded-lg shadow" />
        </div>

        <!-- Info -->
        <div>
          <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ product.name }}</h1>
          <p class="text-gray-600 mb-6">{{ product.description }}</p>
          
          <p class="text-2xl font-extrabold text-green-600 mb-4">
            ${{ product.price }}
          </p>
          <p class="text-sm text-gray-500 mb-6">
            Stock disponible: {{ product.stock }}
          </p>

          <!-- Botones -->
          <div class="flex gap-4">
            <button
              @click="cartStore.add(product)"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow transition"
            >
              🛒 Añadir al carrito
            </button>
            
            <router-link
              to="/"
              class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg shadow transition text-center"
            >
              ⬅️ Volver
            </router-link>
          </div>
        </div>
      </div>

      <!-- Cargando -->
      <div v-else class="text-center text-gray-500 py-12">
        Cargando producto...
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api";
import { cartStore } from "../store/cartStore";

export default {
  data() {
    return {
      product: null,
      cartStore
    };
  },
  async created() {
    try {
      const id = this.$route.params.id;
      const res = await api.get(`/products/${id}`);
      this.product = res.data;
    } catch (err) {
      console.error("Error cargando producto:", err);
      alert("❌ No se pudo cargar el producto");
    }
  }
};
</script>
