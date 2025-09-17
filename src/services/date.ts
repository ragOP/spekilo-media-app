// ISO range utilities (start/end as ISO strings)
export function todayRange() {
  const today = new Date();
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  const end = new Date(today);
  end.setHours(23, 59, 59, 999);
  return { start: start.toISOString(), end: end.toISOString() };
}

export function yesterdayRange() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const start = new Date(d);
  start.setHours(0, 0, 0, 0);
  const end = new Date(d);
  end.setHours(23, 59, 59, 999);
  return { start: start.toISOString(), end: end.toISOString() };
}

export function last7DaysRange() {
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);
  const start = new Date(sevenDaysAgo);
  start.setHours(0, 0, 0, 0);
  const end = new Date(today);
  end.setHours(23, 59, 59, 999);
  return { start: start.toISOString(), end: end.toISOString() };
}

// Y-M-D string utilities (YYYY-MM-DD)
function toYMD(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayYMD() {
  return toYMD(new Date());
}

export function yesterdayYMD() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return toYMD(d);
}

export function last7DaysYMD() {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  return toYMD(d);
}

// Backward-compatible aliases
export const getTodayRangeISO = todayRange;
export const getYesterdayRangeISO = yesterdayRange;
export const getLastSevenDaysRangeISO = last7DaysRange;
export const getTodayYMD = todayYMD;
export const getYesterdayYMD = yesterdayYMD;
export const getLastSevenDaysYMD = last7DaysYMD;


