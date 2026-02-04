<template>
  <section class="detail">
    <button @click="$router.back()" class="btn-back">Tillbaka</button>

    <article v-if="drink" class="drink-info">
      <h1>{{ drink.strDrink }}</h1>
      <img :src="drink.strDrinkThumb" :alt="drink.strDrink" />

      <h2>Ingredienser</h2>
      <ul>
        <li v-for="(ingredient, index) in ingredients" :key="index">
          {{ ingredient }}
        </li>
      </ul>

      <h2>Instruktioner</h2>
      <p>{{ drink.strInstructions }}</p>
    </article>
  </section>
</template>

<script>
import { ref, onMounted, watch } from 'vue'

export default {
  name: 'DrinkDetail',
  props: ['id'],
  setup(props) {
    const drink = ref(null)
    const loading = ref(false)
    const error = ref(null)
    const ingredients = ref([])

    function fetchDrink() {
      loading.value = true
      error.value = null
      drink.value = null

      fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${props.id}`)
        .then(res => {
          if (!res.ok) throw new Error('Fel vid hämtning')
          return res.json()
        })
        .then(data => {
          drink.value = data.drinks[0]


          const ingr = []
          for (let i = 1; i <= 15; i++) {
            const ingredient = drink.value[`strIngredient${i}`]
            const measure = drink.value[`strMeasure${i}`]
            if (ingredient) {
              ingr.push(
                measure ? `${measure.trim()} ${ingredient.trim()}` : ingredient.trim()
              )
            }
          }
          ingredients.value = ingr
        })
        .catch(e => {
          error.value = e.message
        })
        .finally(() => {
          loading.value = false
        })
    }

    onMounted(() => fetchDrink())
    watch(() => props.id, () => fetchDrink())

    return { drink, loading, error, ingredients }
  },
}

</script>

<style scoped>
.detail {
  max-width: 700px;
  margin: 0 auto;
  color: black;
}

.btn-back {
  border: 2px black;
  color: black;
  background-color: #dba973;
  border-radius: 30px;
  padding: 30px 50px;
  font-weight: 600;
  font-size: 10px;
  margin-bottom: 20px;
}

.btn-back:hover {
  background: #d9c8b6;
  color: #1f1c2c;
}

.drink-info {
  background: rgba(255 255 255 / 0.07);
  border-radius: 25px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  padding: 50px 60px;
}

.drink-info h1 {
  font-weight: 700;
  font-size: 50px ;
  margin-bottom: 10px;
  color: black;
}

.drink-info img {
  width: 100%;
  max-height: 350px;
  object-fit: cover;
  border-radius: 20px;
  margin-bottom: 2rem;
  box-shadow: 0 10px 25px rgba(217, 200, 182, 0.5);
}

.drink-info h2 {
  font-weight: 600;
  font-size: 30px;
  margin-bottom: 0.8rem;
  color: black;
  text-shadow: 0 0 10px #d9c8b6bb;
}

.drink-info ul {
  list-style-type: none;
  padding-left: 0;
  margin-bottom: 2rem;
}

.drink-info ul li {
  background: rgba(217, 200, 182, 0.15);
  margin-bottom: 10px;
  border-radius: 15px;
  padding: 8px 30px;
  font-weight: 500;
  font-size: 18px;
  color: black;
  box-shadow: inset 0 0 6px rgba(255,255,255,0.1);
}

.drink-info p {

  font-size: 20px;
  color: black;

}
</style>
