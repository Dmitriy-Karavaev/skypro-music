<script setup>
const route = useRoute();

useHead({
  title: `Skypro.Music — ${route.params.id}`,
});
</script>

<template>
  <section>
    <h2>{{ route.params.id }}</h2>
    <p>Треки категории</p>
  </section>
</template>
