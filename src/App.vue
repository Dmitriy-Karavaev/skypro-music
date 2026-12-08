<script setup>
import Navbar from './components/Navbar.vue'
import Centerblock from './components/Centerblock.vue'
import Sidebar from './components/Sidebar.vue'
</script>

<template>
  <div class="wrapper">
    <div class="container">
      <main class="main">
        <Navbar />
        <Centerblock />
        <Sidebar />
      </main>
    </div>
  </div>
</template>
