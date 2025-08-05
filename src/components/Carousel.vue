<template>
  <div v-if="banners.length > 0" class="relative w-full max-w-7xl mx-auto mt-6 rounded-xl overflow-hidden shadow-lg">
    <div class="relative">
      <img
        :src="banners[current].image"
        alt="Banner"
        class="w-full h-56 sm:h-80 md:h-96 object-cover transition-all duration-700"
      />

      <!-- Botones -->
      <button 
        v-if="banners.length > 1"
        @click="prev" 
        class="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60">
        <i class="fas fa-chevron-left"></i>
      </button>
      <button 
        v-if="banners.length > 1"
        @click="next" 
        class="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>

    <!-- Indicadores -->
    <div v-if="banners.length > 1" class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
      <span 
        v-for="(banner, index) in banners" 
        :key="banner._id"
        @click="current = index"
        class="w-3 h-3 rounded-full cursor-pointer"
        :class="current === index ? 'bg-white' : 'bg-gray-400'">
      </span>
    </div>

    <!-- Botón Editar -->
    <div v-if="isLoggedIn && banners[current]?._id" class="absolute top-4 right-4">
      <router-link
        :to="`/edit-banner/${banners[current]._id}`"
        class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow-md transition">
        ✏️ Editar
      </router-link>
    </div>
  </div>

  <!-- Mensaje si no hay banners -->
  <div v-else class="text-center text-gray-500 py-20">
    <p>No hay banners disponibles 📌</p>
    <router-link 
      v-if="isLoggedIn"
      to="/add-banner"
      class="mt-4 inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition">
      ➕ Crear Banner
    </router-link>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import api from "../services/api";
import { useAuthStore } from "../stores/auth";

const current = ref(0);
const banners = ref([]);
const auth = useAuthStore();
const isLoggedIn = computed(() => auth.isLoggedIn);

function next() {
  current.value = (current.value + 1) % banners.value.length;
}
function prev() {
  current.value = (current.value - 1 + banners.value.length) % banners.value.length;
}

// Cargar banners desde backend
onMounted(async () => {
  try {
    const res = await api.get("/banners");
    banners.value = res.data;
  } catch (err) {
    console.error("Error cargando banners:", err);
  }
});
</script>
