<template>
  <div class="max-w-5xl mx-auto mt-10 px-4">
    <h2 class="text-3xl font-bold text-gray-800 mb-6 text-center">📦 Órdenes</h2>

    <div v-if="orders.length === 0" class="text-center text-gray-600">
      <p>No hay órdenes todavía</p>
    </div>

    <div v-else class="overflow-x-auto shadow-md rounded-lg">
      <table class="w-full border border-gray-200 bg-white rounded-lg">
        <thead>
          <tr class="bg-gray-800 text-white text-sm uppercase tracking-wider">
            <th class="py-3 px-4 text-left">Cliente</th>
            <th class="py-3 px-4 text-left">Email</th>
            <th class="py-3 px-4 text-left">Productos</th>
            <th class="py-3 px-4 text-center">Total</th>
            <th class="py-3 px-4 text-center">Estado</th>
            <th class="py-3 px-4 text-center">Fecha</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="o in orders" 
            :key="o._id"
            class="hover:bg-gray-100 transition-colors"
          >
            <td class="py-3 px-4 font-medium text-gray-700">{{ o.customerName }}</td>
            <td class="py-3 px-4 text-gray-600">{{ o.customerEmail }}</td>
            <td class="py-3 px-4 text-gray-700">
              <ul class="list-disc list-inside space-y-1">
                <li 
                  v-for="item in o.items" 
                  :key="item._id" 
                  class="text-sm text-gray-600"
                >
                  {{ item.name }} <span class="text-gray-500">(x{{ item.quantity }})</span> - 
                  <span class="font-semibold">${{ item.price }}</span>
                </li>
              </ul>
            </td>
            <td class="py-3 px-4 text-center font-bold text-green-600">
              ${{ o.total }}
            </td>
            <td class="py-3 px-4 text-center">
              <span 
                :class="[
                  'px-3 py-1 rounded-full text-sm font-medium',
                  o.status === 'approved' ? 'bg-green-100 text-green-700' : 
                  o.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                  'bg-red-100 text-red-700'
                ]"
              >
                {{ o.status }}
              </span>
            </td>
            <td class="py-3 px-4 text-center text-gray-600">
              {{ new Date(o.createdAt).toLocaleString() }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import api from '../services/api'

export default {
  data() {
    return {
      orders: []
    }
  },
  async created() {
    try {
      const res = await api.get('/orders')
      this.orders = res.data
    } catch (err) {
      console.error('Error cargando órdenes:', err)
    }
  }
}
</script>
