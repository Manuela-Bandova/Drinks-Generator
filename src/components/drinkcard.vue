<template>
  <article class="card" @click="$emit('click')">
    <img :src="drink.strDrinkThumb" :alt="drink.strDrink" />
    <h3>{{ drink.strDrink }}</h3>
  </article>
</template>

<script>
export default {
  name: 'DrinkCard',
  props: {
    drink: {
      type: Object,
      required: true,
    },
  },
}
</script>

<style scoped>
.card {
  background: rgba(255 255 255 / 0.05);
  border-radius: 25px;
  box-shadow:
    0 8px 15px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  width: 180px;
  color: #f0e9e1;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow:
    0 20px 30px rgba(217, 200, 182, 0.6),
    inset 0 0 12px rgba(255, 255, 255, 0.15);
}

.card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-bottom: 3px solid #d9c8b6;
  border-radius: 25px 25px 0 0;
}

.card h3 {
  margin: 20px 25px;
  font-weight: 600;
  font-size: 1.2rem;
  color: black  ;
  text-align: center;
}
</style>
