import { ref, watch } from 'vue'

const PROGRESS = 'qb:progress'

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}')
  } catch {
    return {}
  }
}

export const progress = ref(load(PROGRESS))

watch(progress, (v) => localStorage.setItem(PROGRESS, JSON.stringify(v)), { deep: true })

export function grade(id, value) {
  progress.value[id] = value
}
