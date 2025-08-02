<template>
  <div class="result">
    <h1>⏳ Pago pendiente</h1>
    <p>Tu pago está siendo procesado. Te notificaremos cuando se acredite.</p>
    <router-link to="/">🏠 Volver a la tienda</router-link>
  </div>
</template>

<script>
export default {
  name: 'Pending'
}
</script>

<style>
.result {
  text-align: center;
  margin-top: 50px;
}
</style>
