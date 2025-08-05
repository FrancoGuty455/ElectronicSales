<template>
  <div class="max-w-2xl mx-auto bg-white shadow-md rounded p-6 mt-6">

    <!-- Título -->
    <h2 class="text-2xl font-bold mb-6">🖼️ Gestionar Banners</h2>

    <!-- SI está logueada -->
    <div v-if="isLoggedIn">
      <!-- Subir nuevo banner -->
      <form @submit.prevent="handleSubmit" class="space-y-4 mb-8">
        <div>
          <label class="block font-semibold mb-2">Seleccionar Imagen</label>
          <input type="file" accept="image/*" @change="uploadImage" class="w-full" />
          <div v-if="imagePreview" class="mt-3">
            <img :src="imagePreview" alt="Preview" class="h-40 object-cover rounded" />
          </div>
        </div>

        <button type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow-md">
          Guardar Banner
        </button>
      </form>

      <!-- Listado de banners -->
      <h3 class="text-xl font-bold mb-4">Banners Actuales</h3>
      <div v-if="banners.length === 0" class="text-gray-500 text-center">
        No hay banners cargados.
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div v-for="banner in banners" :key="banner._id"
          class="bg-gray-50 border rounded-lg p-4 flex flex-col items-center shadow">
          <img :src="banner.image" alt="Banner" class="h-32 object-cover rounded mb-3 w-full" />
          <button @click="removeBanner(banner._id)"
            class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-md">
            🗑️ Eliminar
          </button>
        </div>
      </div>
    </div>

    <!-- SI NO está logueada -->
    <div v-else class="text-center text-gray-600">
      <p class="mb-4">⚠️ Debes iniciar sesión para gestionar los banners.</p>
      <router-link to="/login"
        class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md">
        Iniciar Sesión
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "axios";
import { useBannerStore } from "../stores/bannerStore";
import { useAuthStore } from "../stores/auth";

// Stores
const bannerStore = useBannerStore();
const { banners, fetchBanners, addBanner, deleteBanner } = bannerStore;

const auth = useAuthStore();
const isLoggedIn = computed(() => auth.isLoggedIn);

// Imagen temporal
const imagePreview = ref("");

// Cargar banners al montar
onMounted(() => {
  fetchBanners();
});

// Subir imagen a Cloudinary
async function uploadImage(e) {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "ecommerce_preset");

  try {
    const res = await axios.post(
      "https://api.cloudinary.com/v1_1/dyk9kms2q/image/upload",
      formData
    );
    imagePreview.value = res.data.secure_url;
  } catch (err) {
    console.error("Error subiendo imagen:", err);
    alert("❌ Error al subir la imagen");
  }
}

// Guardar banner
async function handleSubmit() {
  if (!imagePreview.value) {
    return alert("📌 Primero sube una imagen");
  }
  await addBanner(imagePreview.value);
  alert("✅ Banner agregado con éxito");
  imagePreview.value = "";
}

// Eliminar banner
async function removeBanner(id) {
  if (confirm("¿Seguro que quieres eliminar este banner?")) {
    await deleteBanner(id);
    alert("✅ Banner eliminado");
  }
}
</script>
