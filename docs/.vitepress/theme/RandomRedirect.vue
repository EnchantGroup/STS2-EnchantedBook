<template>
  <p class="random-redirect-msg">正在随机翻开一页…</p>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter, useData, withBase } from 'vitepress/client'
import { randomPagePoolByLocale } from './randomPagePool'

const router = useRouter()
const { localeIndex } = useData()

onMounted(async () => {
  const key = localeIndex.value ?? 'root'
  const pool = randomPagePoolByLocale[key] ?? randomPagePoolByLocale.root
  const filtered = pool.filter((p) => p !== '/random' && !p.endsWith('/random'))
  if (filtered.length === 0) return
  const pick = filtered[Math.floor(Math.random() * filtered.length)]
  await router.go(withBase(pick), { replace: true })
})
</script>

<style scoped>
.random-redirect-msg {
  margin: 2rem auto;
  max-width: 28rem;
  text-align: center;
  font-size: 1.05rem;
  color: var(--vp-c-text-2);
}
</style>
