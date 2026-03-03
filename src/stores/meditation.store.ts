import { API_ENDPOINTS } from "@/api-constants";
import axiosInstance from "@/axios.config";
import type { Meditation } from "@/interfaces/meditation.interface";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useMeditationStore = defineStore("meditation", () => {
  const meditations = ref<Meditation[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchMeditations() {
    loading.value = true;
    error.value = null;
    try {
      const response = await axiosInstance.get(`${API_ENDPOINTS.meditations}`);
      meditations.value = response.data.data.meditations;
    } catch (err) {
      error.value = "Failed to fetch meditations";
      console.error(err);
    } finally {
      loading.value = false;
    }
  }

  return {
    meditations,
    loading,
    error,
    fetchMeditations,
  };
});
