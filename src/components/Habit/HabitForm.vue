<script>
import { nextTick } from "vue";
export default {
  props: {
    isOpen: Boolean,
    state: String,
    defaultVal: String,
  },
  emits: ["close", "submittedVal"],
  data() {
    return {
      newVal: "",
    };
  },
  methods: {
    validatingVal() {
      //驗證newVal不為空值
      if (!this.newVal.trim()) {
        alert("請輸入習慣");
        return;
      } else {
        this.$emit("submittedVal", this.newVal);
        this.newVal = "";
        if (this.state === "edit") {
          this.$emit("close", true);
        }
      }
    },
  },
  watch: {
    defaultVal: {
      immediate: true,
      handler(defaultVal) {
        this.newVal = defaultVal || "";
      },
    },
    isOpen(val) {
      if (val == true) {
        nextTick(() => this.$refs.inputRef.focus());
      }
    },
  },
};
</script>
<template>
  <div class="form-container" :class="{ active: isOpen }">
    <form @submit.prevent="validatingVal">
      <input type="text" v-model="newVal" ref="inputRef" />
      <button type="submit">{{ state == "add" ? "新增" : "修改" }}</button>
      <button type="button" @click="$emit('close', true)">取消</button>
    </form>
  </div>
</template>
<style scoped>
.form-container {
  position: fixed;
  bottom: -100%;
  left: 0;
  right: 0;
  transition: 0.5s ease;

  background: white;
  padding: 20px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}
.form-container.active {
  bottom: 0;
}
</style>
