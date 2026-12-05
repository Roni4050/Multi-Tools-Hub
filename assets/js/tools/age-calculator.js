/**
 * Age Calculator and Birthday Countdown
 * High precision chronological age & real-time live birthday countdown
 * Includes years, months, days, hours, minutes, and seconds
 */

document.addEventListener('DOMContentLoaded', () => {
  const dobIn = document.getElementById('age-dob');
  const dobTimeIn = document.getElementById('age-dob-time');
  const targetIn = document.getElementById('age-target');
  const targetTimeIn = document.getElementById('age-target-time');
  const liveTickToggle = document.getElementById('live-tick-toggle');
  const setNowBtn = document.getElementById('set-now-btn');

  const resEl = document.getElementById('age-result');
  const timePrecisionEl = document.getElementById('age-time-precision');
  const breakEl = document.getElementById('age-breakdown');
  const birthWeekdayEl = document.getElementById('birth-weekday');
  const zodiacEl = document.getElementById('zodiac-sign');

  const nextBdayDateEl = document.getElementById('next-birthday-date');
  const turningAgeBadgeEl = document.getElementById('turning-age-badge');
  const cdDaysEl = document.getElementById('countdown-days');
  const cdHoursEl = document.getElementById('countdown-hours');
  const cdMinutesEl = document.getElementById('countdown-minutes');
  const cdSecondsEl = document.getElementById('countdown-seconds');

  const statMonthsEl = document.getElementById('stat-months');
  const statWeeksEl = document.getElementById('stat-weeks');
  const statDaysEl = document.getElementById('stat-days');
  const statHoursEl = document.getElementById('stat-hours');
  const statMinutesEl = document.getElementById('stat-minutes');
  const statSecondsEl = document.getElementById('stat-seconds');

  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function getZodiac(month, day) {
    // month is 1-12, day is 1-31
    const zodiacs = [
      { name: '♑ Capricorn', m: 1, d: 19 },
      { name: '♒ Aquarius', m: 2, d: 18 },
      { name: '♓ Pisces', m: 3, d: 20 },
      { name: '♈ Aries', m: 4, d: 19 },
      { name: '♉ Taurus', m: 5, d: 20 },
      { name: '♊ Gemini', m: 6, d: 20 },
      { name: '♋ Cancer', m: 7, d: 22 },
      { name: '♌ Leo', m: 8, d: 22 },
      { name: '♍ Virgo', m: 9, d: 22 },
      { name: '♎ Libra', m: 10, d: 22 },
      { name: '♏ Scorpio', m: 11, d: 21 },
      { name: '♐ Sagittarius', m: 12, d: 21 },
      { name: '♑ Capricorn', m: 12, d: 31 }
    ];
    for (const z of zodiacs) {
      if (month < z.m || (month === z.m && day <= z.d)) {
        return z.name;
      }
    }
    return '♑ Capricorn';
  }

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function setToNow() {
    const now = new Date();
    if (targetIn) {
      targetIn.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    }
    if (targetTimeIn) {
      targetTimeIn.value = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }
  }

  // Initialize target to current moment
  setToNow();

  function parseDateTime(dateVal, timeVal, defaultTime = '00:00:00') {
    if (!dateVal) return null;
    const [y, m, d] = dateVal.split('-').map(Number);
    if (!y || !m || !d) return null;

    let h = 0, min = 0, s = 0;
    const timeStr = timeVal || defaultTime;
    const parts = timeStr.split(':').map(Number);
    if (parts.length >= 1 && !isNaN(parts[0])) h = parts[0];
    if (parts.length >= 2 && !isNaN(parts[1])) min = parts[1];
    if (parts.length >= 3 && !isNaN(parts[2])) s = parts[2];

    return new Date(y, m - 1, d, h, min, s);
  }

  function calculate() {
    const dob = parseDateTime(dobIn ? dobIn.value : '', dobTimeIn ? dobTimeIn.value : '00:00:00');
    const target = parseDateTime(targetIn ? targetIn.value : '', targetTimeIn ? targetTimeIn.value : '00:00:00');

    if (!dob || isNaN(dob.getTime()) || !target || isNaN(target.getTime())) {
      return;
    }

    // Birth weekday & Zodiac
    if (birthWeekdayEl) {
      birthWeekdayEl.textContent = (window.MTH_T?window.MTH_T("Born on")+" ":'Born on ') + WEEKDAYS[dob.getDay()];
    }
    if (zodiacEl) {
      zodiacEl.textContent = getZodiac(dob.getMonth() + 1, dob.getDate());
    }

    const diffMs = target.getTime() - dob.getTime();

    if (diffMs < 0) {
      if (resEl) resEl.textContent = (window.MTH_T?window.MTH_T("Target date is before date of birth"):'Target date is before date of birth');
      if (timePrecisionEl) timePrecisionEl.textContent = (window.MTH_T?window.MTH_T("Please choose a future target date"):'Please choose a future target date');
      if (breakEl) breakEl.textContent = '--';
      return;
    }

    // Accurate chronological Age breakdown (Years, Months, Days, Hours, Minutes, Seconds)
    let y = target.getFullYear() - dob.getFullYear();
    let m = target.getMonth() - dob.getMonth();
    let d = target.getDate() - dob.getDate();
    let h = target.getHours() - dob.getHours();
    let min = target.getMinutes() - dob.getMinutes();
    let s = target.getSeconds() - dob.getSeconds();

    if (s < 0) {
      s += 60;
      min--;
    }
    if (min < 0) {
      min += 60;
      h--;
    }
    if (h < 0) {
      h += 24;
      d--;
    }
    if (d < 0) {
      m--;
      const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      d += prevMonthDays;
    }
    if (m < 0) {
      y--;
      m += 12;
    }

    if (resEl) {
      resEl.textContent = `${y} Years, ${m} Months, ${d} Days`;
    }
    if (timePrecisionEl) {
      timePrecisionEl.textContent = `${h} Hours, ${min} Minutes, ${s} Seconds`;
    }

    // Totals lived units
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(diffMs / (1000 * 60));
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = (diffMs / (1000 * 60 * 60 * 24 * 7)).toFixed(1);
    const totalMonths = (y * 12 + m + d / 30.4375).toFixed(1);

    if (breakEl) {
      breakEl.textContent = `Or ${totalDays.toLocaleString()} days | ${totalHours.toLocaleString()} hours | ${totalMinutes.toLocaleString()} minutes | ${totalSeconds.toLocaleString()} seconds lived`;
    }

    if (statMonthsEl) statMonthsEl.textContent = Number(totalMonths).toLocaleString();
    if (statWeeksEl) statWeeksEl.textContent = Number(totalWeeks).toLocaleString();
    if (statDaysEl) statDaysEl.textContent = totalDays.toLocaleString();
    if (statHoursEl) statHoursEl.textContent = totalHours.toLocaleString();
    if (statMinutesEl) statMinutesEl.textContent = totalMinutes.toLocaleString();
    if (statSecondsEl) statSecondsEl.textContent = totalSeconds.toLocaleString();

    // Next Birthday Countdown
    const thisYearBday = new Date(target.getFullYear(), dob.getMonth(), dob.getDate(), dob.getHours(), dob.getMinutes(), dob.getSeconds());
    let nextBday;
    if (thisYearBday.getTime() > target.getTime()) {
      nextBday = thisYearBday;
    } else {
      nextBday = new Date(target.getFullYear() + 1, dob.getMonth(), dob.getDate(), dob.getHours(), dob.getMinutes(), dob.getSeconds());
    }

    const turningAge = nextBday.getFullYear() - dob.getFullYear();
    const bdayDiffMs = Math.max(0, nextBday.getTime() - target.getTime());

    const cdDays = Math.floor(bdayDiffMs / (1000 * 60 * 60 * 24));
    const cdHours = Math.floor((bdayDiffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const cdMinutes = Math.floor((bdayDiffMs % (1000 * 60 * 60)) / (1000 * 60));
    const cdSeconds = Math.floor((bdayDiffMs % (1000 * 60)) / 1000);

    if (nextBdayDateEl) {
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      nextBdayDateEl.textContent = nextBday.toLocaleDateString(undefined, options);
    }
    if (turningAgeBadgeEl) {
      turningAgeBadgeEl.textContent = `Turning ${turningAge}`;
    }

    if (cdDaysEl) cdDaysEl.textContent = cdDays;
    if (cdHoursEl) cdHoursEl.textContent = pad(cdHours);
    if (cdMinutesEl) cdMinutesEl.textContent = pad(cdMinutes);
    if (cdSecondsEl) cdSecondsEl.textContent = pad(cdSeconds);
  }

  // Event Listeners
  if (dobIn) dobIn.addEventListener('input', calculate);
  if (dobTimeIn) dobTimeIn.addEventListener('input', calculate);
  
  if (targetIn) {
    targetIn.addEventListener('input', () => {
      if (liveTickToggle) liveTickToggle.checked = false;
      calculate();
    });
  }
  if (targetTimeIn) {
    targetTimeIn.addEventListener('input', () => {
      if (liveTickToggle) liveTickToggle.checked = false;
      calculate();
    });
  }

  if (setNowBtn) {
    setNowBtn.addEventListener('click', () => {
      setToNow();
      if (liveTickToggle) liveTickToggle.checked = true;
      calculate();
    });
  }

  // Real-time ticking every second
  setInterval(() => {
    if (liveTickToggle && liveTickToggle.checked) {
      setToNow();
      calculate();
    }
  }, 1000);

  // Initial Calculation
  calculate();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
