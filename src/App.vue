<script setup>
import { useRouter } from 'vue-router'
import { total, randomQuestion } from './data'

const router = useRouter()
const avatarUrl = `${import.meta.env.BASE_URL}avatar.png`

function random() {
  const q = randomQuestion()
  if (q) router.push(`/q/${q.category}/${q.slug}`)
}
</script>

<template>
  <header class="nav">
    <RouterLink to="/" class="brand">
      <img :src="avatarUrl" alt="" class="brand-avatar" />
      团子的面试题库
    </RouterLink>
    <nav class="navlinks">
      <RouterLink to="/">题库</RouterLink>
      <a href="#" @click.prevent="random">随机一题</a>
    </nav>
    <span class="navcount">{{ total }} 题</span>
  </header>
  <RouterView />
</template>
