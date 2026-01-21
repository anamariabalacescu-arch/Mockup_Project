<script setup>
import { useCartStore } from '../stores/cart';
import { computed } from 'vue';

const cart = useCartStore()
const items = computed(() => cart.items)

const remove = (id) => {
    cart.removeFromCart(id)
}
</script>

<template>
    <v-container>
        <h1 class="mb-4">Cart</h1>

        <v-alert v-if="items.length === 0" type="info">
        Your cart is empty
        </v-alert>

        <v-list v-else>
        <v-list-item
            v-for="item in items"
            :key="item.id"
        >
            <v-list-item-title>
            {{ item.name }} - ${{ item.price }}
            </v-list-item-title>

            <template #append>
            <v-btn
                icon="mdi-delete"
                color="red"
                @click="remove(item.id)"
            />
            </template>
        </v-list-item>
        </v-list>
    </v-container>
</template>

<style>
    
</style>