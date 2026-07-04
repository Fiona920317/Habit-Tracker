<script>
export default {
  props: ["habits", "today"],
  emits: ["toggle", "openForm", "delete"],
};
</script>

<template>
  <div class="showHabits" v-for="(habit, key) in habits" :key="habit.id">
    <p>{{ habit.name }}</p>
    <button type="button" @click="$emit('toggle', habit)">
      {{ habit.records[today] ? "已完成" : "未完成" }}
    </button>
    <button type="button" @click="$emit('openForm', habit)">編輯</button>
    <button type="button" @click="$emit('delete', habit.id)">刪除</button>
  </div>
</template>
<style></style>
