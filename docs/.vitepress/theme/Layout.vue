<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import HomeEventIntro from './HomeEventIntro.vue'
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-features-before>
      <HomeEventIntro />
    </template>
  </DefaultTheme.Layout>
</template>
