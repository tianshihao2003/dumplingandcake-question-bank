<script setup>
import { categories, total } from '../data'
</script>

<template>
  <div class="page">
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
