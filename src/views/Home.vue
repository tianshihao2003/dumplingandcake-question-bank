<script setup>
import { useRouter } from 'vue-router'
import { categories, total, randomQuestion } from '../data'

const router = useRouter()

function start() {
  const q = randomQuestion()
  if (q) router.push(`/q/${q.category}/${q.slug}`)
}

const label = (t) => t.replace(/\s*面试题$/, '')
</script>

<template>
  <div class="page">
    <section class="tagbar">
      <button class="tagstart" @click="start">
        <span class="tagstart-icon">🎲</span>
        开刷
      </button>
      <div class="tagpills">
        <RouterLink to="/" class="tagpill on">全部</RouterLink>
        <RouterLink
          v-for="c in categories"
          :key="c.id"
          :to="`/c/${c.id}`"
          class="tagpill"
        >
          {{ label(c.title) }}
        </RouterLink>
      </div>
    </section>

    <div class="grid">
      <RouterLink
        v-for="c in categories"
        :key="c.id"
        :to="`/c/${c.id}`"
        class="cat"
      >
        <span class="catnum">{{ c.count }} 题</span>
        <div class="caticon" :style="{ background: c.color }">{{ c.icon }}</div>
        <div class="catbody">
          <h3>{{ c.title }}</h3>
          <p>{{ c.desc }}</p>
        </div>
      </RouterLink>
    </div>
    <p v-if="!total" class="empty">
      还没有题目。往 content/&lt;分类&gt;/ 里丢一个 .md 文件就算加了一题。
    </p>
  </div>
</template>
