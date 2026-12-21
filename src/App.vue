<script setup>
import NavBar from './components/NavBar.vue'
import CenterBlock from './components/CenterBlock.vue'
import SideBar from './components/SideBar.vue'
import PlayerBar from './components/PlayerBar.vue'
</script>

<template>
  <div class="wrapper">
    <div class="container">
      <main class="main">
        <NavBar />
        <CenterBlock />
        <SideBar />
      </main>
      <PlayerBar />
    </div>
  </div>
</template>
