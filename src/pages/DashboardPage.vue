<template>
  <q-page class="q-pa-lg">
    <div class="text-h4 text-weight-bold">Dashboard</div>

    <div class="q-mt-sm text-grey-7">Bienvenido {{ auth.user?.name }}</div>
  </q-page>
</template>

<script setup lang="ts">
import { useAuthStore } from 'src/stores/auth.store';

const auth = useAuthStore();
</script>
