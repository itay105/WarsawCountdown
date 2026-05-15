const targetDisplay = document.getElementById('endMessage');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

// Create the target moment in Tel Aviv time (Asia/Jerusalem).
// The ISO string includes "+03:00" for June 15, 2026, when Tel Aviv is in DST.
const targetTime = new Date('2026-06-15T11:50:00+03:00');

function pad(value) {
  return value.toString().padStart(2, '0');
}

function updateCountdown() {
  const now = new Date();
  const difference = targetTime.getTime() - now.getTime();

  if (difference <= 0) {
    targetDisplay.textContent = 'The countdown has ended';
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    return;
  }

  const secondsTotal = Math.floor(difference / 1000);
  const days = Math.floor(secondsTotal / 86400);
  const hours = Math.floor((secondsTotal % 86400) / 3600);
  const minutes = Math.floor((secondsTotal % 3600) / 60);
  const seconds = secondsTotal % 60;

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
  targetDisplay.textContent = '';
}

// Run immediately so the page does not wait one second before showing the timer.
updateCountdown();
setInterval(updateCountdown, 1000);
