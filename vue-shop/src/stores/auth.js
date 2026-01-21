import { defineStore } from "pinia";
import {loginMock} from '../services/authService'

export const useAuthStore = defineStore('auth',{
    state: () => ({
        user: null
    }),
    getters:{
        isAuthenticated: (state) => !!state.user
    },
    actions:{
        async login(email, password){
            this.user = await loginMock(email, password)
        },
        logout()
        {
            this.user = null
        }
    }
})