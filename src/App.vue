<script>
import { getToday, fillMissingDates } from "./utils/date";
import HabitList from "./components/Habit/HabitList.vue";
import HabitForm from "./components/Habit/HabitForm.vue";
export default {
  components: { HabitList, HabitForm },
  data() {
    return {
      habits: [],
      saveTimer: null,
      isFormOpen: false,
      formState: "", //add || edit
      editTarget: null, //要編輯的習慣的值
    };
  },
  methods: {
    //開HabitForm
    openAddForm() {
      this.isFormOpen = true;
      this.formState = "add";
      this.editTarget = null;
    },
    openEditForm(habit) {
      this.isFormOpen = true;
      this.formState = "edit";
      this.editTarget = { ...habit }; //原資料habit是個物件，為避免直接改到原habit，所以拷貝
    },
    //
    handleSubmit(newVal) {
      if (this.formState == "add") {
        this.addHabit(newVal);
      } else {
        this.editHabit(newVal);
      }
    },
    //新增習慣
    addHabit(newval) {
      const today = new Date().toLocaleDateString("sv-SE");
      const newHabit = {
        id: Date.now(),
        name: newval,
        createdAt: today,
        records: { [today]: false },
      };
      this.habits.push(newHabit);
      console.log(this.habits);
    },
    //編輯習慣
    editHabit(newVal) {
      const target = this.habits.find((h) => h.id === this.editTarget.id);

      if (target) {
        target.name = newVal;
      }
    },
    //刪除習慣
    deleteHabit(id) {
      this.habits = this.habits.filter((habit) => habit.id !== id);
    },

    //切換完成&未完成狀態
    toggleRecord(habit) {
      habit.records[this.today] = !habit.records[this.today];
    },
    openForm(habit) {
      this.editTarget = habit;
    },
  },
  computed: {
    today() {
      return getToday();
    },
  },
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
    this.habits.forEach((habit) => fillMissingDates(habit));
    console.log(this.habits[0].records);

    //從localStorage裡拿出habits的資料，放入this.habits
    const saveHabits = localStorage.getItem("habits");
    if (saveHabits) {
      this.habits = JSON.parse(saveHabits);
    }
    //啟用fillMissingDates，補齊habits.records
    this.habits.forEach((habit) => fillMissingDates(habit));
  },
};
</script>

<template>
  <button type="button" @click="openAddForm()">新增習慣</button>
  <HabitForm
    :isOpen="isFormOpen"
    :state="formState"
    :defaultVal="editTarget ? editTarget.name : ''"
    @close="isFormOpen = false"
    @submittedVal="handleSubmit"
  />
  <HabitList
    :habits="habits"
    :today="today"
    @toggle="toggleRecord"
    @openForm="openEditForm"
    @delete="deleteHabit"
  />
</template>

<style lang="scss"></style>
