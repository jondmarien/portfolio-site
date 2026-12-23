export function formatDateRange(dateRange) {
  if (!dateRange?.start) {
    return '';
  }

  const { start, end } = dateRange;

  if (!end || end === start) {
    return start;
  }

  return `${start} – ${end}`;
}
