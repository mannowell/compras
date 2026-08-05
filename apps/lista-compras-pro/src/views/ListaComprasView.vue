<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <template #start>
          <ion-buttons>
            <ion-menu-button />
          </ion-buttons>
        </template>
        <ion-title>🛒 Lista de Compras</ion-title>
        <template #end>
          <ion-buttons>
            <ion-button @click="novaLista">
              <ion-icon :icon="addOutline" />
            </ion-button>
          </ion-buttons>
        </template>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-padding">
      <!-- Dashboard / stats -->
      <div v-if="listas.length > 0" class="stats-row">
        <div class="stat-card">
          <div class="stat-num">{{ listas.length }}</div>
          <div class="stat-label">Listas</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">{{ itensPendentes() }}</div>
          <div class="stat-label">Itens p/ comprar</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">€ {{ totalEstimado().toFixed(2) }}</div>
          <div class="stat-label">Estimado</div>
        </div>
      </div>

      <!-- Empty state -->
      <div v-else-if="!loading" class="empty-state">
        <ion-icon :icon="cartOutline" class="empty-icon" />
        <h2>Sem listas ainda</h2>
        <p>Cria a tua primeira lista de compras em segundos.</p>
        <ion-button color="primary" @click="novaLista">
          <ion-icon slot="start" :icon="addOutline" />
          Criar lista
        </ion-button>
      </div>

      <!-- Listas -->
      <ion-list v-if="listas.length > 0" class="lista-cards">
        <ion-item-sliding v-for="lista in listas" :key="String(lista.id)">
          <ion-item class="lista-card" :router-link="'/lista/' + lista.id" button>
            <ion-label>
              <h2>{{ formatDate(lista.data) }} · {{ mercadoNome(lista.mercadoId) }}</h2>
              <p>{{ statusLabel(lista.status) }}</p>
              <ion-progress-bar
                :value="progresso(lista)"
                :color="progresso(lista) === 1 ? 'success' : 'primary'"
              />
              <div class="card-footer">
                <span class="itens-info">{{ itensComprados(lista) }}/{{ itensTotal(lista) }} itens</span>
                <span v-if="totalLista(lista) > 0" class="total-info">€ {{ totalLista(lista).toFixed(2) }}</span>
              </div>
            </ion-label>
          </ion-item>

          <ion-item-options side="end">
            <ion-item-option color="danger" @click="deleteLista(lista.id)">
              <ion-icon slot="icon-only" :icon="trashOutline" />
            </ion-item-option>
          </ion-item-options>
        </ion-item-sliding>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
  import { defineComponent, ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButtons,
    IonButton,
    IonIcon,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonMenuButton,
    IonProgressBar,
  } from '@ionic/vue'
  import { addOutline, cartOutline, trashOutline } from 'ionicons/icons'
  import { ListaCompra, Mercado, ItemLista } from '@/types'
  import { DatabaseService } from '@/services/DatabaseService'

  export default defineComponent({
    name: 'ListaComprasView',
    components: {
      IonPage,
      IonHeader,
      IonToolbar,
      IonTitle,
      IonContent,
      IonList,
      IonItem,
      IonLabel,
      IonButtons,
      IonButton,
      IonIcon,
      IonItemSliding,
      IonItemOptions,
      IonItemOption,
      IonMenuButton,
      IonProgressBar,
    },
    setup() {
      const router = useRouter()
      const db = DatabaseService.getInstance()
      const listas = ref<ListaCompra[]>([])
      const mercados = ref<Mercado[]>([])
      const itensPorLista = ref<Record<number, ItemLista[]>>({})
      const loading = ref(true)

      const loadListas = async () => {
        try {
          await db.init()
          listas.value = await db.getListasCompra()
          mercados.value = await db.getMercados()
          const map: Record<number, ItemLista[]> = {}
          await Promise.all(
            listas.value.map(async l => {
              const id = l.id ?? 0
              map[id] = await db.getItensLista(id)
            })
          )
          itensPorLista.value = map
        } catch (e) {
          console.error('Erro ao carregar listas:', e)
        } finally {
          loading.value = false
        }
      }

      const novaLista = () => {
        router.push('/nova-lista')
      }

      const deleteLista = async (id?: number) => {
        if (id) {
          await db.deleteListaCompra(id)
          await loadListas()
        }
      }

      const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' })
      }

      const mercadoNome = (id?: number) => {
        if (!id) return 'Sem mercado'
        return mercados.value.find(m => m.id === id)?.nome || 'Mercado'
      }

      const statusLabel = (status: string) => {
        return status === 'concluida' ? '✅ Concluída' : '⏳ Pendente'
      }

      const itensLista = (lista: ListaCompra): ItemLista[] => itensPorLista.value[lista.id ?? 0] || []

      const itensTotal = (lista: ListaCompra) => itensLista(lista).length

      const itensComprados = (lista: ListaCompra) => itensLista(lista).filter(i => i.comprado).length

      const progresso = (lista: ListaCompra) => {
        const total = itensTotal(lista)
        return total === 0 ? 0 : itensComprados(lista) / total
      }

      const totalLista = (lista: ListaCompra) =>
        itensLista(lista).reduce((acc, i) => acc + (i.preco || 0) * i.quantidade, 0)

      const itensPendentes = () =>
        listas.value.reduce(
          (acc, l) => acc + itensLista(l).filter(i => !i.comprado).length,
          0
        )

      const totalEstimado = () =>
        listas.value.reduce((acc, l) => acc + totalLista(l), 0)

      onMounted(() => {
        loadListas()
      })

      return {
        listas,
        loading,
        novaLista,
        deleteLista,
        formatDate,
        mercadoNome,
        statusLabel,
        itensComprados,
        itensTotal,
        progresso,
        totalLista,
        itensPendentes,
        totalEstimado,
        addOutline,
        cartOutline,
        trashOutline,
      }
    },
  })
</script>

<style scoped>
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 16px;
  }
  .stat-card {
    background: linear-gradient(135deg, var(--ion-color-primary), var(--ion-color-primary-shade));
    color: #fff;
    border-radius: 14px;
    padding: 14px 10px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }
  .stat-num {
    font-size: 20px;
    font-weight: 700;
  }
  .stat-label {
    font-size: 11px;
    opacity: 0.9;
    margin-top: 2px;
  }
  .lista-card {
    border-radius: 12px;
    margin-bottom: 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    --padding-start: 14px;
  }
  .card-footer {
    display: flex;
    justify-content: space-between;
    margin-top: 8px;
    font-size: 12px;
    color: var(--ion-color-medium);
  }
  .total-info {
    font-weight: 600;
    color: var(--ion-color-success);
  }
  ion-progress-bar {
    margin-top: 8px;
    height: 6px;
    border-radius: 3px;
  }
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
    color: var(--ion-text-color, #666);
    text-align: center;
  }
  .empty-icon {
    font-size: 72px;
    color: var(--ion-color-primary-tint);
    margin-bottom: 12px;
  }
  .empty-state h2 {
    margin: 4px 0;
    font-size: 20px;
  }
  .empty-state p {
    margin: 4px 0 16px;
    font-size: 14px;
  }
</style>
