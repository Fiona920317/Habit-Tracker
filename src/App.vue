<script>
export default {
  data() {
    return {
      habits: [],
      saveTimer: null,
    };
  },
  methods: {
    //補齊沒登入時漏的天數
    fillMissingDates(habit) {
      const start = new Date(habit.createdAt);
      const today = new Date();

      for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toLocaleDateString("sv-SE");

        if (!(dateStr in habit.records)) {
          habit.records[dateStr] = false;
        }
      }
    },
    //新增習慣
    addHabit() {
      if (!this.$refs.addHabitValue.value) {
        console.log("請輸入習慣"); //防呆設計
        return;
      } else {
        const addHabitValue = this.$refs.addHabitValue.value;
        const today = new Date().toLocaleDateString("sv-SE");
        const newHabit = {
          id: Date.now(),
          name: addHabitValue,
          createdAt: today,
          records: { [today]: false },
        };
        this.habits.push(newHabit);
        this.$refs.addHabitValue.value = "";
        console.log(this.habits);
      }
    },
    //刪除習慣
    deleteHabit(id) {
      this.habits = this.habits.filter((habit) => habit.id !== id);
    },
    //切換完成&未完成狀態
    toggleRecord(habit, date) {
      habit.records[date] = !habit.records[date];
    },
  },
  computed: {},
  watch: {
    habits: {
      //監聽habits變更(因為habits是物件，所以需要深層監聽)
      deep: true,
      handler(newVal) {
        //以下為debounce設計，可減少更新localStorage的次數

        //每當habits變更，就重新計時
        clearTimeout(this.saveTimer);
        //設定saveTimer要延遲多久，時間過了之後再把habits放上localStorage裡面
        this.saveTimer = setTimeout(() => {
          console.log(
            "💾 writing localStorage at:",
            new Date().toLocaleTimeString(),
          ); //檢查延遲是否有效
          localStorage.setItem("habits", JSON.stringify(newVal));
        }, 1000);
      },
    },
  },
  created() {
    //檢查fillMissingDates有無正常運作
    this.habits = [
      {
        id: 1,
        name: "test",
        createdAt: "2026-06-20",
        records: {
          "2026-06-20": true,
        },
      },
    ];
    this.habits.forEach((h) => this.fillMissingDates(h));
    console.log(this.habits[0].records);

    //從localStorage裡拿出habits的資料，放入this.habits
    const saveHabits = localStorage.getItem("habits");
    if (saveHabits) {
      this.habits = JSON.parse(saveHabits);
    }
    //啟用fillMissingDates，補齊habits.records
    this.habits.forEach((habit) => this.fillMissingDates(habit));
  },
};
</script>

<template>
  <form class="addHabits">
    <label for="addHabit">請輸入習慣</label>
    <input id="addHabit" type="text" ref="addHabitValue" />
    <button type="button" @click="addHabit()">新增習慣</button>
  </form>
  <div class="showHabits" v-for="(habit, key) in habits" :key="habit.id">
    <p>{{ habit.name }}</p>
    <button
      type="button"
      v-for="(value, date) in habit.records"
      @click="toggleRecord(habit, date)"
    >
      {{ value ? "已完成" : "未完成" }}
    </button>
    <button type="button" @click="deleteHabit(habit.id)">刪除</button>
  </div>
</template>

<style lang="scss"></style>
