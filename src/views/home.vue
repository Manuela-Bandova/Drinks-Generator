<template>
  <div class="home-container">
    <h1>Välj din drink</h1>

    <input type="text" v-model="search" placeholder="Sök drink..." class="search-input" />

    <button @click="updateDisplayedDrinks" class="btn-refresh">Hämta nya drinkar</button>

    <p v-if="loading">Laddar drinkar...</p>
    <p v-if="error" class="error-msg">{{ error }}</p>

    <div v-if="!loading && !error" class="grid">
      <DrinkCard
        v-for="drink in drinks"
        :key="drink.idDrink"
        :drink="drink"
        @click.native="goToDetail(drink.idDrink)"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue'
import DrinkCard from '../components/drinkcard.vue'
import { useRouter } from 'vue-router'

export default {
  name: 'Home',
  components: { DrinkCard },
  setup() {
    const allDrinks = ref([])
    const drinks = ref([])
    const loading = ref(false)
    const error = ref(null)
    const search = ref('')
    const router = useRouter()

    function fetchAllDrinks() {
      loading.value = true
      error.value = null
      fetch('https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail')
        .then(res => {
          if (!res.ok) throw new Error('Något gick fel vid hämtning')
          return res.json()
        })
        .then(data => {
          allDrinks.value = data.drinks
          updateDisplayedDrinks()
        })
        .catch(e => {
          error.value = e.message
        })
        .finally(() => {
          loading.value = false
        })
    }

    function updateDisplayedDrinks() {
      if (!search.value) {
        drinks.value = allDrinks.value
          .sort(() => 0.5 - Math.random())
          .slice(0, 15)
      } else {
        drinks.value = allDrinks.value
          .filter(d =>
            d.strDrink.toLowerCase().includes(search.value.toLowerCase())
          )
          .slice(0, 15)
      }
    }

    watch(search, () => {
      updateDisplayedDrinks()
    })

    onMounted(fetchAllDrinks)

    function goToDetail(id) {
      router.push({ name: 'DrinkDetail', params: { id } })
    }

    return {
      allDrinks,
      drinks,
      loading,
      error,
      search,
      updateDisplayedDrinks,
      goToDetail,
    }
  },
}

</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px;
  text-align: center;
}

h1 {
  color: #5a3e2b;
  margin-bottom: 20px;
}

.search-input {
  padding: 10px 20px;
  width: 250px;
  font-size: 20px;
  border-radius: 25px;
  border: 1px solid #b4977a;
  margin-bottom: 20px;

}

.btn-refresh {
  background: #d9c8b6cc;
  border: none;
  border-radius: 30px;
  padding: 9.6px 24px;
  font-weight: 600;
  color: black;
  box-shadow: 0 5px 10px rgba(217, 200, 182, 0.7);
  transition: background-color 0.3s ease;
  margin-bottom: 24px;
  margin-left: 10px ;
}

.btn-refresh:hover {
  background: #b4977a;
}

.error-msg {
  color: red;
  margin-bottom: 16px;
  font-weight: 700;
}

.grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 40px;
  justify-items: center;
}

</style>
