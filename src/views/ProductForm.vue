<template>
  <div class="max-w-lg mx-auto bg-white shadow-md rounded p-6 mt-6">
    <h2 class="text-xl font-bold mb-4">{{ editing ? "Editar Producto" : "Agregar Producto" }}</h2>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="block font-semibold">Nombre</label>
        <input v-model="form.name" class="w-full border rounded px-3 py-2" required />
      </div>

      <div>
        <label class="block font-semibold">Precio</label>
        <input type="number" v-model="form.price" class="w-full border rounded px-3 py-2" required />
      </div>

      <div>
        <label class="block font-semibold">Imagen</label>
        <input type="file" accept="image/*" @change="uploadImage" class="w-full" />
        <div v-if="form.image" class="mt-2">
          <img :src="form.image" alt="Preview" class="h-32 object-cover rounded" />
        </div>
      </div>

      <div>
        <label class="block font-semibold">Descripción</label>
        <textarea v-model="form.description" class="w-full border rounded px-3 py-2"></textarea>
      </div>

      <div>
        <label class="block font-semibold">Stock</label>
        <input type="number" v-model="form.stock" class="w-full border rounded px-3 py-2" required />
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        {{ editing ? "Actualizar" : "Guardar" }}
      </button>
    </form>
  </div>
</template>

<script>
import api from "../services/api";
import axios from "axios";

export default {
  props: { productId: String },
  data() {
    return {
      form: {
        name: "",
        price: "",
        image: "",
        description: "",
        stock: "",
      },
      editing: false,
    };
  },
  async created() {
    if (this.productId) {
      this.editing = true;
      const res = await api.get(`/products/${this.productId}`);
      this.form = res.data;
    }
  },
  methods: {
    async uploadImage(e) {
      const file = e.target.files[0];
      if (!file) return;


const formData = new FormData();
formData.append("file", file);
formData.append("upload_preset", "ecommerce_preset"); // tu unsigned preset
      try {
        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dyk9kms2q/image/upload",
          formData
        );
        this.form.image = res.data.secure_url;
      } catch (err) {
        console.error("Error subiendo imagen:", err);
        alert("❌ Error al subir la imagen");
      }
    },

    async handleSubmit() {
      try {
        if (this.editing) {
          await api.put(`/products/${this.productId}`, this.form);
          alert("✅ Producto actualizado con éxito");
        } else {
          await api.post("/products", this.form);
          alert("✅ Producto agregado con éxito");
        }
        this.$router.push("/");
      } catch (error) {
        console.error(error);
        alert("❌ Error al guardar el producto");
      }
    },
  },
};
</script>
