import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ProductForm from '../views/ProductForm.vue'
import Orders from '../views/Orders.vue'
import Success from '../views/Success.vue'
import Failure from '../views/Failure.vue'
import Pending from '../views/Pending.vue'
import Login from '../views/Login.vue'
import Cart from '../views/Cart.vue';
const routes = [
  { path: '/', component: Home },
  { path: '/cart', component: Cart, props: route => ({ cart: JSON.parse(localStorage.getItem('cart') || '[]') }) },
  { path: '/edit/:id', component: ProductForm, props: true },
  { path: '/orders', component: Orders },
  { path: '/success', component: Success },
  { path: '/failure', component: Failure },
  { path: '/pending', component: Pending },
   { path: '/add', component: ProductForm, 
    beforeEnter: (to, from, next) => {
      if (localStorage.getItem("auth") === "true") {
        next();
      } else {
        alert("Debes iniciar sesión para acceder.");
        next("/login");
      }
    }
  },
  { path: '/login', component: Login }

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router