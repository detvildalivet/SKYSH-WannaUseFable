export function won(n) {
  const v = Math.round(Number(n) || 0);
  return v.toLocaleString("ko-KR") + "원";
}
export function pct(rate) {
  const v = (Number(rate) || 0) * 100;
  return (v >= 0 ? "+" : "") + v.toFixed(2) + "%";
}
