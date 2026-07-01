<template>
  <div class="tw-relative">
    <UiNotifications />
    <router-view />
  </div>
</template>

<script setup lang="ts">
import UiNotifications from 'src/components/UiNotifications.vue';
</script>
