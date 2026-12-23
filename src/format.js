export function formatDate(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate ?? '';
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function formatTimeRange(startTime, endTime) {
  return `${startTime}\u2013${endTime}`;
}
