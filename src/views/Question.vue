<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { questionsOf, questionById } from '../data'
import { grade, progress } from '../store'

const props = defineProps({ category: String, slug: String })

const q = computed(() => questionById(props.category, props.slug))
const list = computed(() => questionsOf(props.category))
const index = computed(() => list.value.findIndex((x) => x.slug === props.slug))
const prev = computed(() => list.value[index.value - 1])
const next = computed(() => list.value[index.value + 1])

const kw = ref('')
const tab = ref('answer')
const activeToc = ref('')
const revealed = ref(false)
// 移动端：题目列表/目录各开一个抽屉，避免挤在一个页面里
const drawer = ref('')

const sideList = computed(() => {
  const k = kw.value.trim().toLowerCase()
  return k ? list.value.filter((x) => x.title.toLowerCase().includes(k)) : list.value
})

// 评论走博客同款 Waline，按题目 id 分帖
const walineEl = ref(null)
let waline = null
let walineReady

async function mountWaline() {
  if (!walineEl.value || !q.value) return
  if (!walineReady) {
    walineReady = import(/* @vite-ignore */ 'https://unpkg.com/@waline/client@v3/dist/waline.js')
    const css = document.createElement('link')
    css.rel = 'stylesheet'
    css.href = 'https://unpkg.com/@waline/client@v3/dist/waline.css'
    document.head.appendChild(css)
  }
  const { init } = await walineReady
  waline?.destroy()
  waline = init({
    el: walineEl.value,
    serverURL: 'https://waline.tsh520.cn',
    path: `/q/${q.value.id}`,
    lang: 'zh-CN',
    login: 'disable',
    pageview: true,
    wordLimit: [2, 300],
  })
}

onMounted(mountWaline)

watch(
  () => q.value?.id,
  async () => {
    tab.value = 'answer'
    revealed.value = false
    activeToc.value = ''
    drawer.value = ''
    await nextTick()
    observeHeadings()
    mountWaline()
  },
  { immediate: true }
)

let observer
function observeHeadings() {
  observer?.disconnect()
  const nodes = document.querySelectorAll('.qbody .md h2, .qbody .md h3')
  if (!nodes.length) return
  observer = new IntersectionObserver(
    (entries) => {
      const hit = entries.find((e) => e.isIntersecting)
      if (hit) activeToc.value = hit.target.id
    },
    { rootMargin: '-80px 0px -70% 0px' }
  )
  nodes.forEach((n) => observer.observe(n))
}

onBeforeUnmount(() => {
  observer?.disconnect()
  waline?.destroy()
})

function jump(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function judge(value) {
  grade(q.value.id, value)
  revealed.value = true
}
</script>

<template>
  <div v-if="!q" class="page">
    <p class="empty">这道题不存在，可能文件名改了。</p>
  </div>

  <div v-else class="qshell">
    <div class="qtools">
      <button @click="drawer = 'list'">📋 题目列表</button>
      <button v-if="q.toc.length" @click="drawer = 'toc'">🧭 目录</button>
    </div>

    <div v-if="drawer" class="qscrim" @click="drawer = ''"></div>

    <aside class="qside" :class="{ open: drawer === 'list' }">
      <div class="drawerhead">
        题目列表
        <button class="drawerclose" @click="drawer = ''">✕</button>
      </div>
      <input v-model="kw" class="q" placeholder="搜索题目" />
      <RouterLink
        v-for="item in sideList"
        :key="item.id"
        :to="`/q/${item.category}/${item.slug}`"
        class="qitem"
        :class="{ active: item.slug === slug }"
        :title="item.title"
      >
        <span class="qno">{{ item.no }}</span>{{ item.title }}
      </RouterLink>
    </aside>

    <main>
      <div class="card qhead">
        <h1>
          <span class="qno">{{ q.no }}.</span>
          {{ q.title }}
        </h1>
        <div class="qmeta">
          <span class="diff" :class="q.difficulty">{{ q.difficulty }}</span>
          <span v-for="t in q.tags" :key="t" class="tag">{{ t }}</span>
          <span v-if="progress[q.id] === '会'" class="pill">已掌握</span>
          <span v-if="progress[q.id] === '不会'" class="pill bad">待复习</span>
        </div>
      </div>

      <div class="card qbody">
        <div class="tabs">
          <button :class="{ on: tab === 'answer' }" @click="tab = 'answer'">推荐答案</button>
          <button :class="{ on: tab === 'test' }" @click="tab = 'test'">测试一下</button>
        </div>

        <div v-if="tab === 'test'" class="testbar">
          <span>{{ revealed ? '对照下面，看看自己漏了什么' : '先自己讲一遍，再点按钮对答案' }}</span>
          <button class="btn" @click="judge('会')">我会了</button>
          <button class="btn" @click="judge('不会')">没答上来</button>
        </div>

        <div class="pad">
          <div :class="['md', { blur: tab === 'test' && !revealed }]" v-html="q.html"></div>
        </div>

        <div class="pager">
          <RouterLink v-if="prev" :to="`/q/${prev.category}/${prev.slug}`">← {{ prev.title }}</RouterLink>
          <span v-else class="disabled">← 已经是第一题</span>
          <RouterLink v-if="next" :to="`/q/${next.category}/${next.slug}`">{{ next.title }} →</RouterLink>
          <span v-else class="disabled">已经是最后一题 →</span>
        </div>
      </div>

      <div class="card comments">
        <div ref="walineEl" id="waline"></div>
      </div>
    </main>

    <aside v-if="q.toc.length" class="qtoc" :class="{ open: drawer === 'toc' }">
      <div class="drawerhead">
        目录
        <button class="drawerclose" @click="drawer = ''">✕</button>
      </div>
      <div class="tochead">目录</div>
      <a
        v-for="t in q.toc"
        :key="t.id"
        :class="['lv' + t.level, { on: activeToc === t.id }]"
        href="#"
        @click.prevent="jump(t.id); drawer = ''"
      >
        {{ t.text }}
      </a>
    </aside>
  </div>
</template>
