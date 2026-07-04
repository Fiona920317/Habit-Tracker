export function //算出今天的日期物件
getToday() {
  const d = new Date();
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}
export function //補齊沒登入時漏的天數
fillMissingDates(habit) {
  const start = new Date(habit.createdAt);
  const today = new Date();

  for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toLocaleDateString("sv-SE");

    if (!(dateStr in habit.records)) {
      habit.records[dateStr] = false;
    }
  }
}
