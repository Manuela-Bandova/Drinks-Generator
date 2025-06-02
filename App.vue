<template>
  <div id="app">
    <nav>
      <router-link to="/" class="logo">DRINKS</router-link>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
}
</script>

<style>


#app {
  background-color: beige ;
  color:black;
  display: flex;
  flex-direction: column;
}

nav {
  background: darkgoldenrod;
  padding: 25px 60px;
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid #d9c8b6;
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
}

nav .logo {
  font-weight: 700;
  font-size: 40px;
  color: #f0e9e1;
  text-decoration: none;

}

main {
  flex-grow: 1;
  padding: 30px 50px ;
  margin: 0 auto;
}
</style>
