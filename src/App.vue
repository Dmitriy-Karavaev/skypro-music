<script setup>
import Navbar from './components/Navbar.vue'
import Centerblock from './components/Centerblock.vue'
import Sidebar from './components/Sidebar.vue'
import PlayerBar from './components/PlayerBar.vue'
</script>

<template>
  <div class="wrapper">
    <div class="container">
      <main class="main">
        <Navbar />
        <Centerblock />
        <Sidebar />
      </main>
      <PlayerBar />
    </div>
  </div>
</template>
