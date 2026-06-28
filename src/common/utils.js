const MOCK = {
  steps: { current: 8432, goal: 10000, history: [5230, 6890, 9100, 7450, 10200, 8432, 6200] },
  heartRate: { current: 72, min: 58, max: 142, avg: 76, history: [68, 72, 75, 80, 78, 72, 70] },
  sleep: { total: 430, deep: 120, light: 250, rem: 60, awake: 15, history: [410, 445, 398, 420, 450, 430, 380] },
  calories: { current: 1850, goal: 2200 },
  battery: 78
}

export function getHealthData() {
  return {
    steps: MOCK.steps,
    heartRate: MOCK.heartRate,
    sleep: MOCK.sleep,
    calories: MOCK.calories,
    battery: MOCK.battery
  }
}

export function getStepsData() {
  return MOCK.steps
}

export function getHeartRateData() {
  return MOCK.heartRate
}

export function getSleepData() {
  return MOCK.sleep
}

export function getBatteryLevel() {
  return MOCK.battery
}

export function formatTime(date) {
  const d = date || new Date()
  const h = d.getHours().toString().padStart(2, '0')
  const m = d.getMinutes().toString().padStart(2, '0')
  return h + ':' + m
}

export function formatDate(date) {
  const d = date || new Date()
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const month = d.getMonth() + 1
  const day = d.getDate()
  const wd = weekDays[d.getDay()]
  return month + '月' + day + '日 ' + wd
}

export function formatDuration(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h > 0) {
    return h + 'h ' + m + 'm'
  }
  return m + '分钟'
}

export function formatNumber(n) {
  if (n >= 10000) {
    return (n / 10000).toFixed(1) + 'w'
  }
  if (n >= 1000) {
    return (n / 1000).toFixed(1) + 'k'
  }
  return n.toString()
}

export const DAY_LABELS = ['一', '二', '三', '四', '五', '六', '日']
