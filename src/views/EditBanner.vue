<template>
  <div class="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
    <h2 class="text-2xl font-bold mb-6">✏️ Editar Banner</h2>

    <!-- Formulario -->
    <form @submit.prevent="updateBanner" class="space-y-4">
      <!-- Subida de imagen -->
      <div>
        <label class="block font-semibold mb-2">Seleccionar Nueva Imagen</label>
        <input type="file" accept="image/*" @change="uploadImage" class="w-full" />
        <div v-if="form.image" class="mt-3">
          <img :src="form.image" alt="Preview" class="h-40 object-cover rounded shadow-md" />
        </div>
      </div>

      <!-- Botón guardar -->
      <button type="submit"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow-md transition">
        💾 Guardar Cambios
      </button>
    </form>

    <router-link to="/" class="block mt-4 text-blue-600 hover:underline">
      ⬅️ Volver
    </router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "../services/api";
import axios from "axios";
import { useAuthStore } from "../stores/auth";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const form = ref({ image: "" });
const bannerId = route.params.id;

// Cargar banner actual
onMounted(async () => {
  try {
    const res = await api.get(`/banners/${bannerId}`);
    form.value = res.data; // obtenemos el banner directamente por id
  } catch (err) {
    console.error("Error cargando banner:", err);
    alert("❌ No se pudo cargar el banner");
  }
});

// Subida de imagen a Cloudinary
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
    form.value.image = res.data.secure_url;
  } catch (err) {
    console.error("Error subiendo imagen:", err);
    alert("❌ Error al subir la imagen");
  }
}

// Actualizar banner
async function updateBanner() {
  if (!form.value.image) return alert("📌 Sube una imagen primero");

  try {
    await api.put(
      `/banners/${bannerId}`,
      form.value,
      {
        headers: {
          Authorization: `Bearer ${auth.token}`, // 👈 enviamos token al backend
        },
      }
    );
    alert("✅ Banner actualizado con éxito");
    router.push("/");
  } catch (err) {
    console.error("Error al actualizar el banner:", err);
    alert("❌ Error al actualizar el banner");
  }
}
</script>
