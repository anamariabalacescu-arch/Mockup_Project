<script setup>
import { useCartStore } from '../stores/cart';
import { computed } from 'vue';

const cart = useCartStore()
const items = computed(() => cart.items)

const products = computed(()=>{
    return cart.items.map((item) => {
        return {
            ...item, 
            'pieces': items.value.filter(t => t.id === item.id).length
        }
    }).reduce((acc, item) =>{
        if (!acc.some(i => i.name === item.name)) {
            acc.push(item);
        }
        return acc;
    }, [])
})

function increase(product) {
  cart.addToCart(product)
}

function decrease(product) {
    const index = cart.items.findIndex(item => item.id === product.id)
    if (index !== -1) {
        cart.items.splice(index, 1)
    }
}

const headers = [
  { text: 'Product', value: 'name' },
  { text: 'Price', value: 'price' },
  { text: 'Quantity', value: 'pieces' }
]

</script>

<template>
    <v-container>
        <h1 class="mb-4">Cart</h1>

        <v-alert v-if="items.length === 0" type="info">
        Your cart is empty
        </v-alert>

        <!-- <v-list v-else>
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
        </v-list> -->
         <v-data-table
        v-else
        :items="products"
        :headers="headers"
        >
            <template #item.pieces="{ item }">
                <div class="flex items-center gap-2">
                    <button @click="decrease(item)" class="px-2 py-1 bg-gray-200 rounded">-</button>
                    <span>{{ item.pieces }}</span>
                    <button @click="increase(item)" class="px-2 py-1 bg-gray-200 rounded">+</button>
                </div>
            </template>
        </v-data-table>

    </v-container>
</template>

<style>
    
</style>