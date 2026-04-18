import { create } from "zustand";
import axiosInstance from "../api/axiosInstance";

const useProductStore = create((set) => ({
  products: [],
  categories: [],
  selectedProduct: null,
  isLoading: false,

  
  fetchProducts: async (filters = {}) => {
    set({ isLoading: true });

    try {
      const response = await axiosInstance.get("/products", { params: filters });
      const payload = response.data.data;

      set({ products: payload.products, isLoading: false });
      return { success: true, data: payload };
    } catch (error) {
      set({ isLoading: false });
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch products.",
      };
    }
  },

  
  fetchCategories: async () => {
    set({ isLoading: true });

    try {
      const response = await axiosInstance.get("/categories");
      set({ categories: response.data.data, isLoading: false });
      return { success: true, data: response.data.data };
    } catch (error) {
      set({ isLoading: false });
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch categories.",
      };
    }
  },

  
  fetchProductById: async (id) => {
    set({ isLoading: true });

    try {
      const response = await axiosInstance.get(`/products/${id}`);
      set({ selectedProduct: response.data.data, isLoading: false });
      return { success: true, data: response.data.data };
    } catch (error) {
      set({ isLoading: false, selectedProduct: null });
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch product details.",
      };
    }
  },
}));

export default useProductStore;
