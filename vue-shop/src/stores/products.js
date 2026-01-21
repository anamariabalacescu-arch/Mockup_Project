import { defineStore } from "pinia";
import {fetchProducts} from '../services/productService';

export const useProductStore = defineStore('products', {
    state: () => ({
        products: [],
        loading: false
    }),
    actions:{
        async loadProducts(){
            this.loading = true
            this.products = await fetchProducts()
            this.loading = false
        }
    }
})