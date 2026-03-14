<script setup lang="ts">
import FooterContent from '@/components/FooterContent.vue';
import HeaderContent from '@/components/HeaderContent.vue';
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <HeaderContent />

    <main class="flex-grow">
      <slot></slot>
    </main>

    <FooterContent />
  </div>
</template>
