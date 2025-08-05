<template>
  <div class="bg-gray-50 min-h-screen flex flex-col">
    <!-- NAVBAR global -->
    <Navbar />

    <!-- Contenido dinámico -->
    <main class="flex-grow">
      <router-view />
    </main>

    <!-- FOOTER global -->
    <Footer />
  </div>
</template>

<script>
import Navbar from "./views/Navbar.vue";
import Footer from "./views/Footer.vue";

export default {
  components: {
    Navbar,
    Footer
  }
};
</script>

