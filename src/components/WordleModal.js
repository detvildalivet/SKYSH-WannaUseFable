import { useState } from "react";
import { Modal, View, Text, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useMiniGame } from "../context/MiniGameContext";
import { evaluateGuess, pickDailyWord, isoDay, HINT_COST, MAX_TRIES } from "../utils/wordle";
import { WORD_LENGTH, WORD_BANK } from "../data/wordle";
import Field from "./Field";
import PixelButton from "./PixelButton";
import theme from "../theme";

// Wordle 타일 색상 — 정답/포함/없음을 나타내는 전용 색이라 theme에 없는 값을 여기서만 씀
// (theme.colors.up/down은 상승·하락 전용 의미라 재사용하지 않음).
const CORRECT = "#4CAF50";
const PRESENT = "#E0A82E";

function Tile({ ch, state }) {
  const bg = state === "correct" ? CORRECT : state === "present" ? PRESENT : theme.colors.sub;
  return (
    <View
      style={{
        width: 40, height: 40, marginRight: 6, borderRadius: theme.pixel.radiusRound,
        backgroundColor: bg, alignItems: "center", justifyContent: "center",
      }}
    >
      <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.md, color: "#fff", includeFontPadding: false }}>{ch}</Text>
    </View>
  );
}

export default function WordleModal({ visible, onClose }) {
  const { points, wordle, submitWordleGuess, useHint } = useMiniGame();
  const [guess, setGuess] = useState("");
  const [err, setErr] = useState("");

  if (!wordle) return null;
  const today = isoDay(Date.now());
  const answer = pickDailyWord(today, WORD_BANK);
  const over = wordle.solved || wordle.failed;
  const triesLeft = MAX_TRIES - wordle.guesses.length;
  const hintsLeft = WORD_LENGTH - 1 - wordle.hintsUsed;

  function onGuessChange(t) {
    // 한글 입력은 조합 중인 자모까지 문자 수에 포함되므로, 매 keystroke마다 자르거나
    // 네이티브 maxLength로 강제 제한하면 마지막 음절 조합 중 입력이 막혀버린다
    // (예: "ㄴ"을 "ㄹ"로 바꿀 수 없음). 길이 검증은 제출 시 applyGuess에서 처리한다.
    setGuess(t);
  }
  function submit() {
    setErr("");
    const r = submitWordleGuess(guess);
    if (!r.ok) { setErr(r.error); return; }
    setGuess("");
  }
  function hint() {
    setErr("");
    const r = useHint();
    if (!r.ok) setErr(r.error);
  }

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="always"
          style={{
            flexGrow: 0,
            backgroundColor: theme.colors.chrome,
            borderTopWidth: theme.pixel.border, borderLeftWidth: theme.pixel.border, borderRightWidth: theme.pixel.border,
            borderColor: theme.colors.ink,
            borderTopLeftRadius: theme.pixel.radiusRound, borderTopRightRadius: theme.pixel.radiusRound,
          }}
          contentContainerStyle={{ padding: theme.spacing.lg }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginBottom: theme.spacing.sm }}>
            <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.lg, color: theme.colors.brand, includeFontPadding: false }}>
              금융 워들
            </Text>
            <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>
              {points}P 보유
            </Text>
          </View>
          <Text style={{ fontFamily: theme.font.regular, color: theme.colors.sub, marginBottom: theme.spacing.md }}>
            {WORD_LENGTH}음절 금융 단어를 {MAX_TRIES}번 안에 맞혀보세요. 하루 한 번만 도전할 수 있어요.
          </Text>

          {wordle.guesses.map((g, i) => (
            <View key={i} style={{ flexDirection: "row", marginBottom: 8 }}>
              {evaluateGuess(answer, g).map((t, j) => (
                <Tile key={j} ch={t.ch} state={t.state} />
              ))}
            </View>
          ))}

          {wordle.hints.length > 0 && !over && (
            <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.xs, color: theme.colors.warn, marginBottom: 8, includeFontPadding: false }}>
              힌트: {wordle.hints.map((h) => `${h.index + 1}번째 음절 = ${h.ch}`).join(", ")}
            </Text>
          )}

          {!over && (
            <Field
              label={`정답 입력 (${triesLeft}번 남음)`}
              value={guess}
              onChangeText={onGuessChange}
              placeholder={`${WORD_LENGTH}음절 단어`}
              error={err}
            />
          )}

          {over && (
            <Text
              style={{
                fontFamily: theme.font.pixel, fontSize: theme.size.md, color: wordle.solved ? CORRECT : theme.colors.up,
                marginBottom: theme.spacing.sm, includeFontPadding: false,
              }}
            >
              {wordle.solved ? "정답입니다! 🎉" : `아쉬워요! 정답은 "${answer}" 였어요.`}
            </Text>
          )}

          <View style={{ flexDirection: "row" }}>
            <PixelButton title="닫기" onPress={onClose} color={theme.colors.border} textColor={theme.colors.text} style={{ flex: 1, marginRight: 8 }} />
            {!over && (
              <>
                <PixelButton
                  title={`힌트 (${HINT_COST}P)`}
                  onPress={hint}
                  color={theme.colors.warn}
                  disabled={hintsLeft <= 0 || points < HINT_COST}
                  style={{ flex: 1, marginRight: 8 }}
                />
                <PixelButton title="확인" onPress={submit} color={theme.colors.brand} style={{ flex: 2 }} />
              </>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
