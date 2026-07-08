import { useMemo, useState } from "react";
import { Modal, View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { D, mul, trunc, cmp, gte } from "../utils/decimal";
import { won } from "../utils/format";
import theme from "../theme";

// coin: { market, name, nick, dp }, side: 'buy'|'sell', price: string, holdingQty: string|null
export default function TradeModal({ visible, coin, side, price, holdingQty, cashKRW, onClose, onConfirm }) {
  const [qty, setQty] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  const total = useMemo(() => {
    if (!coin || !qty || isNaN(Number(qty))) return "0";
    return trunc(mul(qty, price), 0);
  }, [coin, qty, price]);

  if (!coin) return null;

  function onQtyChange(t) {
    // 부동소수점 왜곡 방지: 문자열 그대로 받고 마켓 dp로 절사만
    const cleaned = t.replace(/[^0-9.]/g, "");
    setQty(cleaned);
  }
  function fillMax() {
    if (side === "sell" && holdingQty) setQty(trunc(holdingQty, coin.dp));
  }
  async function confirm() {
    setErr("");
    if (!qty || cmp(qty, "0") <= 0) { setErr("수량을 입력하세요"); return; }
    const q = trunc(qty, coin.dp);
    if (cmp(q, "0") <= 0) { setErr("수량이 너무 작습니다"); return; }
    if (side === "buy" && cmp(mul(q, price), cashKRW) > 0) { setErr("가용현금이 부족합니다"); return; }
    if (side === "sell" && !gte(holdingQty || "0", q)) { setErr("보유 수량을 초과했습니다"); return; }
    const r = await onConfirm({ qty: q, password: pw });
    if (!r.ok) { setErr(r.error || "체결에 실패했습니다"); return; }
    setQty(""); setPw(""); onClose();
  }

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={{ backgroundColor: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: theme.spacing.lg }}>
          <Text style={{ fontFamily: theme.font.bold, fontSize: 20, color: side === "buy" ? theme.colors.up : theme.colors.down, marginBottom: 4 }}>
            {coin.name} {side === "buy" ? "매수" : "매도"}
          </Text>
          <Text style={{ fontFamily: theme.font.regular, color: theme.colors.sub, marginBottom: theme.spacing.md }}>
            현재가 {won(price)} · {coin.nick}
          </Text>

          <Text style={{ fontFamily: theme.font.bold, marginBottom: 4 }}>수량</Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: theme.spacing.md }}>
            <TextInput value={qty} onChangeText={onQtyChange} keyboardType="decimal-pad" placeholder={`최대 ${coin.dp}자리`}
              style={{ flex: 1, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.sm, padding: theme.spacing.md, fontFamily: theme.font.regular }} />
            {side === "sell" && (
              <Pressable onPress={fillMax} style={{ marginLeft: 8, padding: theme.spacing.md, backgroundColor: theme.colors.down, borderRadius: theme.radius.sm }}>
                <Text style={{ color: "#fff", fontFamily: theme.font.bold }}>전량</Text>
              </Pressable>
            )}
          </View>
          {side === "sell" && holdingQty ? (
            <Text style={{ fontFamily: theme.font.regular, color: theme.colors.sub, marginBottom: theme.spacing.md }}>보유 {trunc(holdingQty, coin.dp)} {coin.nick}</Text>
          ) : null}

          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: theme.spacing.md }}>
            <Text style={{ fontFamily: theme.font.bold, color: theme.colors.sub }}>총 금액</Text>
            <Text style={{ fontFamily: theme.font.bold, color: theme.colors.text, fontSize: 16 }}>{won(total)}</Text>
          </View>

          <Text style={{ fontFamily: theme.font.bold, marginBottom: 4 }}>비밀번호</Text>
          <TextInput value={pw} onChangeText={setPw} secureTextEntry keyboardType="number-pad" maxLength={6} placeholder="가입시 설정한 비밀번호"
            style={{ borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.sm, padding: theme.spacing.md, fontFamily: theme.font.regular, marginBottom: theme.spacing.md }} />

          {err ? <Text style={{ color: theme.colors.up, fontFamily: theme.font.regular, marginBottom: 8 }}>{err}</Text> : null}
          <View style={{ flexDirection: "row" }}>
            <Pressable onPress={onClose} style={{ flex: 1, padding: theme.spacing.md, alignItems: "center", borderRadius: theme.radius.md, backgroundColor: theme.colors.border, marginRight: 8 }}>
              <Text style={{ fontFamily: theme.font.bold, color: theme.colors.text }}>취소</Text>
            </Pressable>
            <Pressable onPress={confirm} style={{ flex: 2, padding: theme.spacing.md, alignItems: "center", borderRadius: theme.radius.md, backgroundColor: side === "buy" ? theme.colors.up : theme.colors.down }}>
              <Text style={{ fontFamily: theme.font.bold, color: "#fff" }}>{side === "buy" ? "매수 체결" : "매도 체결"}</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
