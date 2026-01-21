<script setup>
import { RouterLink, RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue';

</script>

<template>
  <v-app>
    <AppHeader/>
    <v-main class="pa-4">
      <router-view/>
    </v-main>
  </v-app>
</template>

<style scoped>
.v-main{
  margin-top: 5rem;

}
</style>
