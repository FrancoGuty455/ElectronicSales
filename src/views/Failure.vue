<template>
  <div class="result">
    <h1>❌ Error en el pago</h1>
    <p>Tu pago no pudo ser procesado. Intenta nuevamente.</p>
    <router-link to="/">🔄 Reintentar compra</router-link>
  </div>
</template>

<script>
export default {
  name: 'Failure'
}
</script>

<style>
.result {
  text-align: center;
  margin-top: 50px;
}
</style>
