<script setup>
import { ref } from 'vue'

const props = defineProps({
  command: { type: String, required: true },
})

const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.command)
  } catch {
    // 回退方案：非 https / 旧浏览器下 clipboard API 不可用
    const ta = document.createElement('textarea')
    ta.value = props.command
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try {
      document.execCommand('copy')
    } catch {}
    document.body.removeChild(ta)
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 1800)
}
</script>

<template>
  <div class="cmd-copy">
    <pre class="cmd-copy-text"><code>{{ command }}</code></pre>
    <button
      class="cmd-copy-btn"
      :class="{ 'is-done': copied }"
      type="button"
      :aria-label="copied ? '已复制' : '复制指令'"
      @click="copy"
    >
      {{ copied ? '✓ 已复制' : '复制指令' }}
    </button>
  </div>
</template>
