export function formatDateRange(dateRange) {
  if (!dateRange) {
    return null;
  }

  const { start, end } = dateRange;
  if (!start) {
    return end ?? null;
  }
  if (!end || end === start) {
    return start;
  }

  return `${start} – ${end}`;
}
