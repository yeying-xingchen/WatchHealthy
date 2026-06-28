const MOCK = {
  steps: { current: 8432, goal: 10000, history: [5230, 6890, 9100, 7450, 10200, 8432, 6200] },
  heartRate: { current: 72, min: 58, max: 142, avg: 76, history: [68, 72, 75, 80, 78, 72, 70] },
  sleep: { total: 430, deep: 120, light: 250, rem: 60, awake: 15, history: [410, 445, 398, 420, 450, 430, 380] },
  calories: { current: 1850, goal: 2200 },
  battery: 78
}

// 运动类型定义：图标、默认配速快应用无 unicode emoji 时用文字标识
const WORKOUT_TYPES = [
  { key: 'run', name: '户外跑', icon: '跑', color: '#FF6B6B', met: 9.8 },
  { key: 'walk', name: '步行', icon: '走', color: '#4ECDC4', met: 3.5 },
  { key: 'cycle', name: '骑行', icon: '骑', color: '#00D9FF', met: 7.5 },
  { key: 'indoor', name: '室内跑', icon: '室', color: '#9C27B0', met: 8.0 },
  { key: 'swim', name: '游泳', icon: '游', color: '#2196F3', met: 8.3 },
  { key: 'free', name: '自由训练', icon: '由', color: '#FFD93D', met: 5.0 }
]

// 近期运动记录（已完成）：时长(秒)、距离(米)、卡路里、类型
const WORKOUT_HISTORY = [
  { type: 'run', date: '06-27', duration: 2580, distance: 5600, calories: 412, avgHr: 152 },
  { type: 'walk', date: '06-26', duration: 1800, distance: 2200, calories: 95, avgHr: 98 },
  { type: 'cycle', date: '06-25', duration: 3600, distance: 18000, calories: 480, avgHr: 135 }
]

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

export function getWorkoutTypes() {
  return WORKOUT_TYPES
}

export function getWorkoutHistory() {
  return WORKOUT_HISTORY
}

export function getWorkoutType(key) {
  return WORKOUT_TYPES.find(t => t.key === key) || WORKOUT_TYPES[0]
}

// 估算卡路里：基于 MET 体重(默认70kg) 时长(秒)
export function estimateCalories(met, seconds, weightKg) {
  const w = weightKg || 70
  return Math.round((met * w * (seconds / 3600)))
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

// 把秒数格式化为 H:MM:SS 或 M:SS
export function formatDurationClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  const mm = m.toString().padStart(2, '0')
  const ss = sec.toString().padStart(2, '0')
  if (h > 0) {
    return h + ':' + mm + ':' + ss
  }
  return mm + ':' + ss
}

// 配速：每公里用时 (距离为米)
export function formatPace(seconds, distanceMeters) {
  if (!distanceMeters || distanceMeters < 1) return '--'
  const paceSec = seconds / (distanceMeters / 1000)
  const m = Math.floor(paceSec / 60)
  const s = Math.round(paceSec % 60).toString().padStart(2, '0')
  return m + "'" + s + '"/km'
}

// 距离米转公里展示
export function formatDistance(distanceMeters) {
  if (!distanceMeters) return '0.00'
  return (distanceMeters / 1000).toFixed(2)
}
