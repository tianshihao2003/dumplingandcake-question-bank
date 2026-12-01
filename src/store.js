import { ref, watch } from 'vue'

const PROGRESS = 'qb:progress'
const NOTES = 'qb:notes'

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}')
  } catch {
    return {}
  }
}

export const progress = ref(load(PROGRESS))
export const notes = ref(load(NOTES))

watch(progress, (v) => localStorage.setItem(PROGRESS, JSON.stringify(v)), { deep: true })
watch(notes, (v) => localStorage.setItem(NOTES, JSON.stringify(v)), { deep: true })

export function grade(id, value) {
  progress.value[id] = value
}
