import { defineStore } from "pinia";
import { ref } from "vue";
import api from "../services/api";
import { useAuthStore } from "./auth"; // Importamos tu authStore

export const useBannerStore = defineStore("banner", () => {
  const banners = ref([]);
  const auth = useAuthStore();

  // Cargar banners
  async function fetchBanners() {
    try {
      const res = await api.get("/banners");
      banners.value = res.data;
    } catch (err) {
      console.error("Error cargando banners:", err);
    }
  }

  // Agregar banner
  async function addBanner(image) {
    try {
      await api.post(
        "/banners",
        { image },
        {
          headers: { Authorization: `Bearer ${auth.token}` },
        }
      );
      await fetchBanners();
    } catch (err) {
      console.error("Error agregando banner:", err);
    }
  }

  // Eliminar banner
  async function deleteBanner(id) {
    try {
      await api.delete(`/banners/${id}`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      await fetchBanners();
    } catch (err) {
      console.error("Error eliminando banner:", err);
    }
  }

  return { banners, fetchBanners, addBanner, deleteBanner };
});
