<template>
  <div class="bg-gray-50 min-h-screen flex flex-col">
    
  <!-- Carousel -->
    <Carousel />
    

    <!-- LISTADO DE PRODUCTOS -->
    <section id="catalogo" class="max-w-7xl mx-auto px-6 py-12 flex-grow">
      <div class="flex justify-between items-center mb-8">
        <h2 class="text-3xl font-bold text-gray-800">📦 Nuestro Catálogo</h2>
        <router-link 
          v-if="isLoggedIn"
          to="/add-producto"
          class="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition">
          ➕ Añadir Producto
        </router-link>
      </div>

      <div v-if="filteredProducts.length === 0" class="text-center text-gray-500">
        <p class="text-lg">Actualmente no hay productos disponibles</p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div 
          v-for="p in filteredProducts"
          :key="p._id"
          class="bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col"
        >
          <router-link :to="`/product/${p._id}`" class="block">
            <img :src="p.image" :alt="p.name"
              class="w-full h-56 object-cover rounded-t-xl hover:opacity-90 transition" />
            <div class="p-5">
              <h3 class="text-lg font-semibold text-gray-800 truncate">{{ p.name }}</h3>
              <p class="text-gray-600 text-sm mt-1 line-clamp-2">{{ p.description }}</p>
              <p class="text-xl font-bold text-green-600 mt-3">${{ p.price }}</p>
              <p class="text-sm text-gray-500">Stock: {{ p.stock }}</p>
            </div>
          </router-link>

          <!-- Controles -->
          <div class="p-4 flex justify-between items-center border-t">
            <div v-if="inCart(p._id)" class="flex items-center gap-2">
              <button @click="decrease(p._id)" class="bg-gray-200 px-3 py-1 rounded-lg">-</button>
              <span class="text-lg font-medium">{{ getQuantity(p._id) }}</span>
              <button @click="increase(p._id)" class="bg-gray-200 px-3 py-1 rounded-lg">+</button>
            </div>
            <button 
              v-else
              @click="addToCart(p)"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow-md transition">
              🛒 Añadir
            </button>
          </div>

          <!-- Botones de edición y eliminación -->
          <div v-if="isLoggedIn" class="p-4 flex justify-between gap-2 border-t">
            <router-link 
              :to="`/edit-product/${p._id}`"
              class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow transition">
              ✏️ Editar
            </router-link>
            <button 
              @click="deleteProduct(p._id)"
              class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow transition">
              🗑️ Eliminar
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import Carousel from "../components/Carousel.vue";
import { ref, computed, onMounted } from "vue";
import api from "../services/api";
import { cartStore } from "../store/cartStore";
import { useAuthStore } from "../stores/auth";

const cart = cartStore;
const auth = useAuthStore();

const products = ref([]);
const searchQuery = ref("");

const isLoggedIn = computed(() => auth.isLoggedIn);

onMounted(async () => {
  try {
    const res = await api.get("/products");
    products.value = res.data;
  } catch (err) {
    console.error("Error cargando productos:", err);
  }
});

const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value;
  return products.value.filter(p =>
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

function addToCart(product) { cart.add(product); }
function increase(id) { cart.increase(id); }
function decrease(id) { cart.decrease(id); }
function inCart(id) { return cart.cart.some(item => item._id === id); }
function getQuantity(id) {
  const item = cart.cart.find(item => item._id === id);
  return item ? item.quantity : 0;
}

async function deleteProduct(id) {
  if (confirm("¿Seguro que quieres eliminarlo?")) {
    try {
      await api.delete(`/products/${id}`);
      products.value = products.value.filter(p => p._id !== id);
      alert("✅ Producto eliminado con éxito");
    } catch (error) {
      console.error(error);
      alert("❌ Error al eliminar el producto");
    }
  }
}
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>

