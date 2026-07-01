<template>
  <div class="tw-fixed tw-top-5 tw-right-5 tw-z-[9999] tw-space-y-3">
    <transition-group name="fade-up">
      <div
        v-for="n in ui.notifications"
        :key="n.id"
        class="tw-min-w-[260px] tw-max-w-sm tw-p-4 tw-rounded-xl tw-shadow-lg tw-text-white tw-flex tw-items-center tw-gap-3"
        :class="getColor(n.type)"
      >
        <q-icon :name="getIcon(n.type)" />

        <span class="tw-text-sm tw-font-medium">
          {{ n.message }}
        </span>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { useUiStore } from 'src/stores/ui.store';

const ui = useUiStore();

const getColor = (type: string) => {
  return {
    success: 'tw-bg-green-500',
    error: 'tw-bg-red-500',
    info: 'tw-bg-blue-500',
  }[type];
};

const getIcon = (type: string) => {
  return {
    success: 'check_circle',
    error: 'error',
    info: 'info',
  }[type];
};
</script>

<style scoped>
.fade-up-enter-active {
  animation: fadeUp 0.3s ease;
}
.fade-up-leave-active {
  animation: fadeUp 0.2s ease reverse;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
