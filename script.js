// Your launch date. Months are 0-indexed in JS, so 8 = September.
// Prefer a plain string? new Date("2026-09-01T09:00:00").getTime()
const launch = new Date(2026, 8, 1, 9, 0, 0).getTime();

const els = {
  days:    document.getElementById("days"),
  hours:   document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

const pad = (n) => String(n).padStart(2, "0");   // 7 -> "07"

// Start the clock FIRST so 'timer' exists even if the date is already past.
const timer = setInterval(tick, 1000);
tick();                                           // paint now, don't wait 1s

function tick() {
  const diff = launch - Date.now();

  // Reached launch: stop the interval and swap the whole block.
  if (diff <= 0) {
    clearInterval(timer);
    document.getElementById("countdown").innerHTML = "<li>We're live!</li>";
    return;
  }

  const sec = 1000, min = sec * 60, hr = min * 60, day = hr * 24;
  els.days.textContent    = pad(Math.floor(diff / day));
  els.hours.textContent   = pad(Math.floor((diff % day) / hr));
  els.minutes.textContent = pad(Math.floor((diff % hr) / min));
  els.seconds.textContent = pad(Math.floor((diff % min) / sec));
}
