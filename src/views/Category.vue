<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { categoryById, questionsOf } from '../data'

const props = defineProps({ category: String })
const router = useRouter()

const cat = computed(() => categoryById(props.category))
const list = computed(() => questionsOf(props.category))

const kw = ref('')
const diff = ref('')
const tag = ref('')

const tags = computed(() => [...new Set(list.value.flatMap((q) => q.tags))])

const filtered = computed(() => {
  const k = kw.value.trim().toLowerCase()
  return list.value.filter((q) => {
    if (k && !q.title.toLowerCase().includes(k)) return false
    if (diff.value && q.difficulty !== diff.value) return false
    if (tag.value && !q.tags.includes(tag.value)) return false
    return true
  })
})

function start() {
  const first = filtered.value[0] || list.value[0]
  if (first) router.push(`/q/${first.category}/${first.slug}`)
}

async function share() {
  try {
    await navigator.clipboard.writeText(location.href)
  } catch {
    /* 复制失败就不提示了 */
  }
}
</script>

<template>
  <div class="page narrow">
    <section class="card hero">
      <div class="heroicon" :style="{ background: cat?.color }">
        {{ cat?.icon }}
      </div>
      <div>
        <h1>{{ cat?.title }}</h1>
        <p>{{ cat?.desc }}</p>
        <div class="actions">
          <button class="btn primary" @click="start">开始刷题</button>
          <button class="btn" @click="share">分享</button>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="listhead">
        <h2>题目列表</h2>
        <input v-model="kw" class="q" placeholder="搜索题目" />
        <select v-model="diff" class="q">
          <option value="">全部难度</option>
          <option>简单</option>
          <option>中等</option>
          <option>困难</option>
        </select>
        <select v-model="tag" class="q">
          <option value="">全部标签</option>
          <option v-for="t in tags" :key="t">{{ t }}</option>
        </select>
      </div>

      <table v-if="filtered.length">
        <thead>
          <tr>
            <th style="width: 76px">序号</th>
            <th>题目</th>
            <th style="width: 100px">难度</th>
            <th style="width: 240px">标签</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="q in filtered" :key="q.id">
            <td class="num">{{ q.no }}</td>
            <td>
              <RouterLink :to="`/q/${q.category}/${q.slug}`">{{ q.title }}</RouterLink>
            </td>
            <td><span class="diff" :class="q.difficulty">{{ q.difficulty }}</span></td>
            <td>
              <span v-for="t in q.tags" :key="t" class="tag">{{ t }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else class="empty">没有匹配的题目</p>
    </section>
  </div>
</template>
