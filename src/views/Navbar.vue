<script setup>
import { computed } from "vue";
import { cartStore } from "../store/cartStore";
import { useAuthStore } from "../stores/auth";

const cart = cartStore;
const auth = useAuthStore();

const isLoggedIn = computed(() => auth.isLoggedIn);

function logout() {
  auth.logout();
}
</script>

<template>
  <nav class="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      
      <!-- LOGO -->
      <router-link to="/" class="flex items-center gap-2 text-xl font-bold text-yellow-600">
        <img src="/logo.png" alt="ElectronicSales" class="h-10 sm:h-16 w-auto object-contain" />
      </router-link>
<!-- Buscador -->
<div class="hidden sm:flex flex-grow order-3 sm:order-2 justify-center">
  <input 
    type="text"
    placeholder="Buscar productos, marcas y más..."
    class="w-96 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
  />
</div>
      <!-- Acciones -->
      <div class="flex items-center gap-4 order-2 sm:order-3">
        <!-- Añadir producto -->
        <router-link 
          v-if="isLoggedIn"
          to="/add-producto"
          class="text-xs sm:text-sm bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-2 rounded-lg shadow-md">
          ➕ Añadir
        </router-link>

        <!-- Carrito -->
        <router-link to="/cart" class="relative text-gray-700 hover:text-yellow-600 text-xl sm:text-2xl">
          <i class="fas fa-shopping-cart"></i>
          <span v-if="cart.cart.length > 0"
            class="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
            {{ cart.cart.length }}
          </span>
        </router-link>

        <!-- Login / Logout -->
        <router-link 
          v-if="!isLoggedIn" 
          to="/login"
          class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 sm:px-4 py-2 rounded-lg shadow-md text-xs sm:text-sm">
          Ingresar
        </router-link>
        <button 
          v-else 
          @click="logout"
          class="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-2 rounded-lg shadow-md text-xs sm:text-sm">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </nav>
</template>
