<script setup>
import { onMounted, computed } from 'vue';
import { useProductStore } from '../stores/products';
import ProductCard from '../components/ProductCard.vue';

const productStore = useProductStore()

onMounted(() => {
    productStore.loadProducts()
})

const products = computed(() => productStore.products)
const loading = computed(() => productStore.loading)
</script>

<template>
    <v-container>
    <h1 class="mb-4">Products</h1>

    <v-progress-circular
        v-if="loading"
        indeterminate
        color="primary"
    />

    <v-row v-else>
        <v-col
        v-for="product in products"
        :key="product.id"
        cols="12"
        md="4"
        >
        <ProductCard :product="product" />
        </v-col>
    </v-row>
    </v-container>
</template>

<style>
    
</style>