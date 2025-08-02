<template>
  <div class="bg-green-100 min-h-screen">
    <!-- NAVBAR -->
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-blue-600 flex items-center gap-2">
          🛍️ Mi Tienda
        </h1>
        <div class="flex gap-6 text-gray-700 font-medium">
          
          <router-link v-if="isLoggedIn" to="/orders" class="hover:text-blue-600">Órdenes</router-link>
<router-link 
  v-if="isLoggedIn"
  to="/add" 
  class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
  ➕ Agregar Producto
</router-link>
        </div>
 
<router-link 
  v-if="!isLoggedIn"
  to="/login" 
  class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
  🔑 Iniciar Sesión
</router-link>

<button 
  v-else
  @click="logout"
  class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
  🚪 Cerrar Sesión
</button>
<router-link 
  to="/cart"
  class="relative text-gray-700 hover:text-blue-600"
>
  🛒
  <span 
    v-if="cart.length > 0" 
    class="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 rounded-full">
    {{ cart.length }}
  </span>
</router-link>

      </div>
    </nav>

    <!-- CONTENIDO -->
    <div class="max-w-7xl mx-auto px-6 py-10">
      <h2 class="text-2xl font-bold text-gray-800 mb-8">📦 Productos Disponibles</h2>

      <!-- Si no hay productos -->
      <div v-if="products.length === 0" class="text-center text-gray-500">
        <p>No hay productos todavía</p>
      </div>

      <!-- GRID DE PRODUCTOS -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div
          v-for="p in products"
          :key="p._id"
          class="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition-shadow flex flex-col"
        >
          <img :src="p.image" :alt="p.name" class="w-full h-48 object-cover rounded mb-4" />
          <h3 class="text-lg font-semibold text-gray-800">{{ p.name }}</h3>
          <p class="text-gray-600 text-sm mb-2 line-clamp-2">{{ p.description }}</p>
          <p class="text-xl font-bold text-green-600 mb-2">${{ p.price }}</p>
          <p class="text-sm text-gray-500 mb-4">Stock: {{ p.stock }}</p>

          <div class="mt-auto flex gap-2">
            <button
  @click="addToCart(p)"
  class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
>
  🛍️ Agregar
</button>

           <router-link
  v-if="isLoggedIn"
  :to="`/edit/${p._id}`"
  class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded"
>
  ✏️
</router-link>
<button
  v-if="isLoggedIn"
  @click="deleteProduct(p._id)"
  class="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
>
  🗑️
</button>

          </div>
        </div>
      </div>

      <!-- Carrito -->
      <div class="mt-12">
        <Cart :cart="cart" @remove-from-cart="removeFromCart" @clear-cart="cart = []" />
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api";
import Cart from "../views/Cart.vue";

export default {
  components: { Cart },
  data() {
    return {
      products: [],
      cart: []
    };
  },
  async created() {
  try {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) this.cart = savedCart;

    const res = await api.get("/products");
    this.products = res.data;
  } catch (err) {
    console.error("Error cargando productos:", err);
  }
  },
  computed: {
  isLoggedIn() {
    return localStorage.getItem("auth") === "true";
  }
},
  methods: {
  addToCart(product) {
  const item = this.cart.find(p => p._id === product._id);
  if (item) {
    item.quantity++;
  } else {
    this.cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(this.cart));
},

    removeFromCart(id) {
      this.cart = this.cart.filter((p) => p._id !== id);
    },
logout() {
  localStorage.removeItem("auth");
  localStorage.removeItem("token");
  this.$router.push("/");
},

    async deleteProduct(id) {
      if (confirm("¿Seguro que quieres eliminarlo?")) {
        try {
          await api.delete(`/products/${id}`);
          this.products = this.products.filter((p) => p._id !== id);
          alert("✅ Producto eliminado con éxito");
        } catch (error) {
          console.error(error);
          alert("❌ Error al eliminar el producto");
        }
      }
    }
  }
};
</script>
