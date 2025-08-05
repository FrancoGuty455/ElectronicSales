<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import api from "../services/api";

const router = useRouter();
const auth = useAuthStore();

const form = ref({
  username: "",
  password: ""
});

async function handleLogin() {
  try {
    // Llamada real al backend
    const res = await api.post("/auth/login", form.value);
    const token = res.data.token;

    // Guardar en el store
    auth.login(token);
    router.push("/");
  } catch (err) {
    console.error("Error al iniciar sesión:", err);
    alert("❌ Usuario o contraseña incorrectos");
  }
}
</script>

<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center text-gray-700">Iniciar Sesión</h2>
      
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-600">Usuario</label>
          <input v-model="form.username" type="text" class="w-full px-4 py-2 border rounded" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-600">Contraseña</label>
          <input v-model="form.password" type="password" class="w-full px-4 py-2 border rounded" required />
        </div>
        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
          Ingresar
        </button>
      </form>
    </div>
  </div>
</template>
