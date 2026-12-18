import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import App from './App.vue'
import { pinia } from './providers/pinia'
import { router } from './router'
import './styles/main.scss'

createApp(App).use(PrimeVue, { unstyled: true }).use(pinia).use(router).mount('#app')
