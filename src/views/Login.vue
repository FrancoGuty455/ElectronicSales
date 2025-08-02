<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white shadow-lg rounded-xl w-full max-w-md p-8">
      <h2 class="text-2xl font-bold text-center text-blue-600 mb-6">
        🔑 Iniciar Sesión
      </h2>

      <form @submit.prevent="handleLogin" class="space-y-5">
        <div>
          <label class="block text-gray-700 mb-2">Usuario</label>
          <input
            v-model="username"
            type="text"
            placeholder="Ingresa tu usuario"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div>
          <label class="block text-gray-700 mb-2">Contraseña</label>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Ingresar
        </button>
      </form>

      <p v-if="error" class="text-red-500 text-sm mt-4 text-center">{{ error }}</p>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      username: "",
      password: "",
      error: "",
    };
  },
  methods: {
    async handleLogin() {
      try {
        const res = await api.post("/auth/login", {
          username: this.username,
          password: this.password,
        });

        // Guardar token en localStorage
        localStorage.setItem("auth", "true");
        localStorage.setItem("token", res.data.token);

        // Redirigir al inicio
        this.$router.push("/");
      } catch (err) {
        console.error(err);
        this.error = "Usuario o contraseña incorrectos";
      }
    },
  },
};
</script>
