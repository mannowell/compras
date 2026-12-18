<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <template #start>
          <ion-buttons>
            <ion-menu-button />
          </ion-buttons>
        </template>
        <ion-title>🔥 Promoções</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-padding">
      <div class="header-info">
        <p>Exemplos ilustrativos — preços e validades fictícios, sem fonte real de promoções ligada.</p>
      </div>

      <div class="promo-grid">
        <div v-for="promo in promos" :key="promo.id" class="promo-card">
          <div class="promo-top">
            <span class="promo-tag">{{ promo.supermercado }}</span>
            <span class="promo-desconto">-{{ promo.desconto }}%</span>
          </div>
          <h3>{{ promo.produto }}</h3>
          <div class="promo-precos">
            <span class="preco-original">€ {{ promo.precoOriginal.toFixed(2) }}</span>
            <span class="preco-promo">€ {{ promo.precoPromo.toFixed(2) }}</span>
          </div>
          <p class="promo-validade">Válido até {{ promo.validade }}</p>
          <ion-button size="small" fill="outline" @click="usarPromo(promo)">
            Adicionar à lista
          </ion-button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
  import { defineComponent } from 'vue'
  import { useRouter } from 'vue-router'
  import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonMenuButton,
  } from '@ionic/vue'

  interface Promocao {
    id: number
    produto: string
    supermercado: string
    precoOriginal: number
    precoPromo: number
    desconto: number
    validade: string
  }

  export default defineComponent({
    name: 'PromocoesView',
    components: {
      IonPage,
      IonHeader,
      IonToolbar,
      IonTitle,
      IonContent,
      IonButtons,
      IonButton,
      IonMenuButton,
    },
    setup() {
      const router = useRouter()

      // Dados de EXEMPLO (ilustrativos). Sem fonte real de promoções ligada;
      // nunca apresentar como ofertas reais.
      const promos: Promocao[] = [
        {
          id: 1,
          produto: 'Azeite virgem extra 500ml',
          supermercado: 'Continente',
          precoOriginal: 5.99,
          precoPromo: 3.99,
          desconto: 33,
          validade: '15/08',
        },
        {
          id: 2,
          produto: 'Café moído 250g',
          supermercado: 'Lidl',
          precoOriginal: 2.89,
          precoPromo: 1.99,
          desconto: 31,
          validade: '12/08',
        },
        {
          id: 3,
          produto: 'Papel higiénico 4 rolos',
          supermercado: 'Pingo Doce',
          precoOriginal: 2.49,
          precoPromo: 1.59,
          desconto: 36,
          validade: '10/08',
        },
        {
          id: 4,
          produto: 'Peito de frango 1kg',
          supermercado: 'Continente',
          precoOriginal: 5.49,
          precoPromo: 3.99,
          desconto: 27,
          validade: '11/08',
        },
        {
          id: 5,
          produto: 'Detergente loiça 500ml',
          supermercado: 'Lidl',
          precoOriginal: 1.79,
          precoPromo: 0.99,
          desconto: 45,
          validade: '14/08',
        },
        {
          id: 6,
          produto: 'Bananas 1kg',
          supermercado: 'Pingo Doce',
          precoOriginal: 1.49,
          precoPromo: 0.99,
          desconto: 34,
          validade: '09/08',
        },
      ]

      const usarPromo = (promo: Promocao) => {
        router.push({ path: '/nova-lista', query: { produto: promo.produto } })
      }

      return {
        promos,
        usarPromo,
      }
    },
  })
</script>

<style scoped>
  .header-info {
    color: var(--ion-color-medium);
    font-size: 14px;
    margin-bottom: 14px;
  }
  .promo-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .promo-card {
    background: #fff;
    border-radius: 14px;
    padding: 14px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .promo-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .promo-tag {
    background: var(--ion-color-primary-tint, #e8f1ff);
    color: var(--ion-color-primary);
    font-size: 11px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 20px;
  }
  .promo-desconto {
    background: #ff3b30;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 20px;
  }
  .promo-card h3 {
    margin: 4px 0 0;
    font-size: 14px;
    line-height: 1.3;
    min-height: 36px;
  }
  .promo-precos {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .preco-original {
    color: var(--ion-color-medium);
    text-decoration: line-through;
    font-size: 13px;
  }
  .preco-promo {
    color: var(--ion-color-success);
    font-size: 18px;
    font-weight: 700;
  }
  .promo-validade {
    font-size: 11px;
    color: var(--ion-color-medium);
    margin: 0;
  }
  @media (max-width: 380px) {
    .promo-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
