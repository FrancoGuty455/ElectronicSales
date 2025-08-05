import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore("auth", () => {
  const isLoggedIn = ref(localStorage.getItem("auth") === "true");
  const token = ref(localStorage.getItem("token") || "");

  function login(userToken) {
    localStorage.setItem("auth", "true");
    localStorage.setItem("token", userToken);
    isLoggedIn.value = true;
    token.value = userToken;
  }

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    isLoggedIn.value = false;
    token.value = "";
  }

  return { isLoggedIn, token, login, logout };
});
