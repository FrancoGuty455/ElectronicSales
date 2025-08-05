import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Success from "../views/Success.vue";
import Failure from "../views/Failure.vue";
import Pending from "../views/Pending.vue";
import Login from "../views/Login.vue";
import Cart from "../views/Cart.vue";
import ProductDetail from "../views/ProductDetail.vue";
import AddProducts from "../views/AddProduct.vue";
import AddBanner from "../views/AddBanner.vue"; 
import EditProduct from "../views/EditProduct.vue";
import { useAuthStore } from "../stores/auth";

// Middleware para proteger rutas
const requireAuth = (to, from, next) => {
  const auth = useAuthStore();
  if (auth.isLoggedIn) {
    next();
  } else {
    alert("⚠️ Debes iniciar sesión para acceder.");
    next("/login");
  }
};

const routes = [
  { path: "/", component: Home },

  // Carrito
  {
    path: "/cart",
    component: Cart,
    props: route => ({ cart: JSON.parse(localStorage.getItem("cart") || "[]") })
  },

  // Detalle del producto
  {
    path: "/product/:id",
    component: ProductDetail,
    props: true
  },

  // Agregar producto (protegido)
  {
    path: "/add-producto",
    component: AddProducts,
    beforeEnter: requireAuth
  },

  // Editar producto (protegido)
  {
    path: "/edit-product/:id",
    component: EditProduct,
    props: true,
    beforeEnter: requireAuth
  },

  // Editar banner (protegido)
  {
    path: "/edit-banner/:id",
    component: () => import("../views/EditBanner.vue"),
    props: true,
    beforeEnter: requireAuth
  },

  // Checkout resultado
  { path: "/success", component: Success },
  { path: "/failure", component: Failure },
  { path: "/pending", component: Pending },

  // Login
  { path: "/login", component: Login },
    { path: "/add-banner", component: AddBanner, beforeEnter: requireAuth },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
