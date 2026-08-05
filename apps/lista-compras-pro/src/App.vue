<template>
  <ion-app id="main-content">
    <MenuLateral />
    <ion-router-outlet />

    <ion-tab-bar slot="bottom">
      <ion-tab-button @click="irPara('/listas')">
        <ion-icon :icon="listOutline" />
        <ion-label>Listas</ion-label>
      </ion-tab-button>
      <ion-tab-button @click="irPara('/promocoes')">
        <ion-icon :icon="flameOutline" />
        <ion-label>Promoções</ion-label>
      </ion-tab-button>
      <ion-tab-button @click="irPara('/produtos')">
        <ion-icon :icon="cubeOutline" />
        <ion-label>Produtos</ion-label>
      </ion-tab-button>
      <ion-tab-button @click="irPara('/mercados')">
        <ion-icon :icon="storefront" />
        <ion-label>Mercados</ion-label>
      </ion-tab-button>
    </ion-tab-bar>
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/vue'
import { useRouter } from 'vue-router'
import { listOutline, flameOutline, cubeOutline, storefront } from 'ionicons/icons'
import MenuLateral from './components/MenuLateral.vue'

const router = useRouter()
const irPara = (path: string) => {
  router.push(path)
}
</script>

<style scoped>
ion-tab-bar {
  --background: var(--ion-color-light);
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.08);
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
