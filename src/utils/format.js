export function won(n) {
  const v = Math.round(Number(n) || 0);
  return v.toLocaleString("ko-KR") + "원";
}
export function pct(rate) {
  const v = (Number(rate) || 0) * 100;
  return (v >= 0 ? "+" : "") + v.toFixed(2) + "%";
}

// 코인 단가 표기: 원 미만 시세(대부분의 밈코인)가 반올림으로 0원이 되지 않도록
// 자릿수에 맞춰 소수를 유지한다. won()은 총자산/현금 등 정수 원화 표기 전용.
export function coinPrice(n) {
  const v = Number(n) || 0;
  const abs = Math.abs(v);
  let dp;
  if (abs >= 100) dp = 0;
  else if (abs >= 1) dp = 2;
  else if (abs >= 0.01) dp = 4;
  else dp = 6;
  let s = v.toFixed(dp);
  if (dp > 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
  return s + "원";
}
