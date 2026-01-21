<script setup>
import { useAuthStore } from '../stores/auth';
import { computed } from 'vue';
import { useCartStore } from '../stores/cart';

const auth = useAuthStore()
const cart = useCartStore()
const isAuthenticated = computed(() => auth.isAuthenticated)
const length = computed(()=> cart.items.length)

const logout = () =>{
    auth.logout()
}
</script>

<template>
    <v-app-bar app color="primary" dark>
        <v-toolbar-title>Vue Shop</v-toolbar-title>

         <v-spacer />

        <v-btn to="/" variant="text">Home</v-btn>
        <v-btn to="/products" variant="text" v-if="isAuthenticated">Products</v-btn>
        <v-btn class="productsCountParent" to="/cart" variant="text" v-if="isAuthenticated">Cart <span class="productsCount">{{ length }}</span></v-btn>

        <v-btn
        v-if="!isAuthenticated"
        to="/login"
        variant="outlined"
        >
        Login
        </v-btn>

        <v-btn
        v-else
        variant="outlined"
        @click="logout"
        >
        Logout
        </v-btn>
    </v-app-bar>
</template>

<style>
.v-btn {
    color: white;
    margin: 5px;
}

.productsCountParent{
    position: relative;
}

.productsCount{
  position: absolute;
  top: -5px;               
  right: -5px;             
  background: red;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  font-weight: bold;
  line-height: 1;
  min-width: 18px;         
  text-align: center;
  box-shadow: 0 0 2px rgba(0,0,0,0.3);
}
</style>