<script setup>
import { useCartStore } from '../stores/cart';

const props = defineProps({product: Object})
const cart = useCartStore()

const addToCart = () => cart.addToCart(props.product)

</script>

<template>
    <v-card>
        <v-card-title>{{ product.name }}</v-card-title>
        <v-card-text>${{ product.price }}</v-card-text>
        <v-card-actions>
            <v-btn color="primary" @click="addToCart">Add</v-btn>
        </v-card-actions>
    </v-card>
</template>

<style>
    
</style>