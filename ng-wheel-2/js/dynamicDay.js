const days = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
];

const today = new Date();
const currentDay = days[today.getDay()];

document.getElementById("dayText").textContent = currentDay;