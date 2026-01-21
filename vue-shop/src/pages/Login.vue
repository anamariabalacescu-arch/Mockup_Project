<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const email = ref('')
const password = ref('')

const auth = useAuthStore()
const router = useRouter()

const handleLogin = async() => {
    await auth.login(email.value, password.value)
    router.push('/products')
}
</script>

<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Login</v-card-title>

          <v-card-text>
            <v-text-field
              v-model="email"
              label="Email"
            />
            <v-text-field
              v-model="password"
              label="Password"
              type="password"
            />
          </v-card-text>

          <v-card-actions>
            <v-btn
              color="primary"
              block
              @click="handleLogin"
            >
              Login
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style>
    
</style>