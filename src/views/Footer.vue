<template>
  <footer class="bg-gray-900 text-white py-4 sm:py-6 mt-auto">
    <div class="max-w-7xl mx-auto px-4 flex flex-wrap justify-center sm:justify-between items-center gap-6 text-center sm:text-left">
      
      <!-- Contacto -->
      <div class="flex items-center gap-4">
        <h3 class="font-bold text-sm sm:text-lg text-yellow-400">Contáctanos:</h3>
        <a href="https://wa.me/543624283021?text=Hola%20ElectronicSales,%20quiero%20hacer%20una%20consulta"
           target="_blank"
           class="flex items-center gap-2 text-gray-300 hover:text-green-400 transition text-xs sm:text-base">
          <i class="fab fa-whatsapp text-lg sm:text-xl text-green-500"></i>
          <span>WhatsApp</span>
        </a>
        <a href="mailto:contacto@electronicsales.com"
           class="flex items-center gap-2 text-gray-300 hover:text-red-500 transition text-xs sm:text-base">
          <i class="fab fa-google text-lg sm:text-xl text-red-500"></i>
          <span>Gmail</span>
        </a>
      </div>

      <!-- Redes Sociales -->
      <div class="flex items-center gap-4">
        <h3 class="font-bold text-sm sm:text-lg text-yellow-400">Síguenos:</h3>
        <a href="https://facebook.com/electronicsales" target="_blank"
           class="hover:scale-110 transition">
          <i class="fab fa-facebook text-lg sm:text-2xl text-blue-500"></i>
        </a>
        <a href="https://instagram.com/electronicsales" target="_blank"
           class="hover:scale-110 transition">
          <i class="fab fa-instagram text-lg sm:text-2xl text-pink-500"></i>
        </a>
      </div>
    </div>
  </footer>
</template>

<script>
export default { name: "Footer" };
</script>
