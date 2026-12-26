<template>
  <div v-if="show" class="notification" :class="type" role="alert">
    {{ message }}
  </div>
</template>

<script setup>
defineProps({
  show: { type: Boolean, default: false },
  message: { type: String, default: '' },
  type: { type: String, default: 'error' },
});
</script>

<style scoped>
.notification {
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
}
.notification.error {
  background: #fdecea;
  color: #b3261e;
}
.notification.success {
  background: #e6f4ea;
  color: #1e7e34;
}
</style>
