<template>
  <div class="result">
    <h1>✅ ¡Pago exitoso!</h1>
    <p>Tu compra fue procesada con éxito.</p>
    <router-link to="/">🏠 Volver a la tienda</router-link>
  </div>
</template>

<script>
export default {
  name: 'Success'
}
</script>

<style>
.result {
  text-align: center;
  margin-top: 50px;
}
</style>
