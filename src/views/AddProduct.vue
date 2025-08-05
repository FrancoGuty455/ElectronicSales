<template>
  <div class="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
    <h2 class="text-2xl font-bold mb-6">➕ Agregar Producto</h2>

    <form @submit.prevent="createProduct" class="space-y-4">
      <input v-model="product.name" type="text" placeholder="Nombre"
        class="w-full px-4 py-2 border rounded" required />

      <input v-model="product.price" type="number" placeholder="Precio"
        class="w-full px-4 py-2 border rounded" required />

      <!-- Subida de imagen -->
      <div>
        <label class="block font-semibold">Imagen</label>
        <input type="file" accept="image/*" @change="uploadImage" class="w-full" />
        <div v-if="product.image" class="mt-2">
          <img :src="product.image" alt="Preview" class="h-32 object-cover rounded" />
        </div>
      </div>

      <textarea v-model="product.description" placeholder="Descripción"
        class="w-full px-4 py-2 border rounded"></textarea>

      <input v-model="product.stock" type="number" placeholder="Stock"
        class="w-full px-4 py-2 border rounded" required />

      <button type="submit"
        class="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded">
        💾 Guardar Producto
      </button>
    </form>

    <router-link to="/" class="block mt-4 text-blue-600 hover:underline">
      ⬅️ Volver
    </router-link>
  </div>
</template>

<script>
import api from "../services/api";
import axios from "axios";

export default {
  data() {
    return {
      product: {
        name: "",
        price: "",
        image: "",
        description: "",
        stock: ""
      }
    };
  },
  methods: {
    async uploadImage(e) {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "ecommerce_preset"); // tu preset de Cloudinary

      try {
        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dyk9kms2q/image/upload",
          formData
        );
        this.product.image = res.data.secure_url;
      } catch (err) {
        console.error("Error subiendo imagen:", err);
        alert("❌ Error al subir la imagen");
      }
    },

    async createProduct() {
      try {
        await api.post("/products", this.product);
        alert("✅ Producto agregado con éxito");
        this.$router.push("/");
      } catch (err) {
        console.error("Error creando producto:", err);
        alert("❌ No se pudo guardar el producto");
      }
    }
  }
};
</script>
