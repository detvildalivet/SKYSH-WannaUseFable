import { useState } from "react";
import { ScrollView, View, Text } from "react-native";
import { useRouter } from "expo-router";
import { useLeague } from "../../src/context/LeagueContext";
import { useLeagueStandings } from "../../src/hooks/useLeagueStandings";
import { pct } from "../../src/utils/format";
import PixelFrame from "../../src/components/PixelFrame";
import PixelButton from "../../src/components/PixelButton";
import Field from "../../src/components/Field";
import theme from "../../src/theme";

const WEIGHT_LABEL = { small: "소형 리그", mid: "중형 리그", large: "대형 리그" };
const LEADERBOARD_LIMIT = 5;

function Card({ children }) {
  return (
    <PixelFrame style={{ padding: theme.spacing.lg, marginBottom: theme.spacing.md }}>
      {children}
    </PixelFrame>
  );
}

function Row({ label, value, valueColor }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
      <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>
        {label}
      </Text>
      <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: valueColor || theme.colors.text, includeFontPadding: false }}>
        {value}
      </Text>
    </View>
  );
}

export default function League() {
  const router = useRouter();
  const { league, setNickname } = useLeague();
  const { ready, hasLimit, needsNickname, weightClass, daysLeft, standings, mine, lastSeason } = useLeagueStandings();
  const [nicknameInput, setNicknameInput] = useState("");

  if (!ready) return null;

  if (!hasLimit) {
    return (
      <ScrollView style={{ backgroundColor: theme.colors.base }} contentContainerStyle={{ padding: theme.spacing.md }}>
        <Card>
          <Text style={{ fontFamily: theme.font.regular, color: theme.colors.sub }}>
            리그에 참가하려면 먼저 자산 탭에서 투자 한도를 설정하세요.
          </Text>
        </Card>
      </ScrollView>
    );
  }

  if (needsNickname) {
    return (
      <ScrollView
        style={{ backgroundColor: theme.colors.base }}
        contentContainerStyle={{ padding: theme.spacing.md, flexGrow: 1, justifyContent: "center" }}
        keyboardShouldPersistTaps="handled"
      >
        <Card>
          <Text
            style={{
              fontFamily: theme.font.pixel,
              fontSize: theme.size.md,
              color: theme.colors.text,
              marginBottom: theme.spacing.sm,
              includeFontPadding: false,
            }}
          >
            리그 닉네임을 정해주세요
          </Text>
          <Field
            label="닉네임"
            value={nicknameInput}
            onChangeText={setNicknameInput}
            placeholder="리그에서 표시될 이름"
            maxLength={12}
          />
          <PixelButton
            title="리그 참가하기"
            onPress={() => nicknameInput.trim() && setNickname(nicknameInput)}
            color={theme.colors.brand}
          />
        </Card>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: theme.colors.base }} contentContainerStyle={{ padding: theme.spacing.md }}>
      {/* 시즌 헤더 */}
      <Card>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.md, color: theme.colors.brand, includeFontPadding: false }}>
            시즌 {league.season.id}
          </Text>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>
            D-{daysLeft}
          </Text>
        </View>
      </Card>

      {/* 내 카드: 체급/순위/총점/점수 분해 */}
      <Card>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: theme.spacing.sm }}>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>
            {WEIGHT_LABEL[weightClass]}
          </Text>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.text, includeFontPadding: false }}>
            {mine.rank}위 / {standings.length}명
          </Text>
        </View>
        <Text style={{ fontFamily: theme.font.bold, fontSize: 32, color: theme.colors.text, marginBottom: theme.spacing.md }}>
          {mine.totalScore}점
        </Text>
        <Row
          label="수익률 점수"
          value={`${mine.returnScore}점 (${pct(mine.returnPct / 100)})`}
          valueColor={mine.returnPct >= 0 ? theme.colors.up : theme.colors.down}
        />
        <Row label="방어력 점수" value={`${mine.defenseScore}점`} />
        <Row label="활동성 점수" value={`${mine.activityScore}점`} />
      </Card>

      {/* 리더보드: 상위 N + 내 순위가 밖이면 별도로 추가 노출 */}
      <Card>
        <Text
          style={{
            fontFamily: theme.font.pixel,
            fontSize: theme.size.md,
            color: theme.colors.text,
            marginBottom: theme.spacing.md,
            includeFontPadding: false,
          }}
        >
          리더보드
        </Text>
        {standings.slice(0, LEADERBOARD_LIMIT).map((s) => (
          <Row
            key={s.rank}
            label={`${s.rank}위  ${s.nickname}${s.isUser ? " (나)" : ""}`}
            value={`${s.totalScore}점`}
            valueColor={s.isUser ? theme.colors.brand : theme.colors.text}
          />
        ))}
        {mine.rank > LEADERBOARD_LIMIT && (
          <Row
            label={`${mine.rank}위  ${mine.nickname} (나)`}
            value={`${mine.totalScore}점`}
            valueColor={theme.colors.brand}
          />
        )}
      </Card>

      {/* 지난 시즌 기록 (제한 노출) */}
      {lastSeason && (
        <Card>
          <Text style={{ fontFamily: theme.font.pixel, fontSize: theme.size.sm, color: theme.colors.sub, includeFontPadding: false }}>
            지난 시즌({lastSeason.seasonId}): {lastSeason.rank}위 / {lastSeason.entrants}명, {lastSeason.totalScore}점
          </Text>
        </Card>
      )}

      {/* 활동성(미니게임) 연동 지점 — 실제 활동성 점수는 게임 탭 플레이 결과로 적립된다 */}
      <Card>
        <Text style={{ fontFamily: theme.font.regular, color: theme.colors.sub, marginBottom: theme.spacing.sm }}>
          미니게임에 참여하면 활동성 점수를 얻을 수 있어요.
        </Text>
        <PixelButton title="미니게임 하러 가기" onPress={() => router.push("/(tabs)/games")} color={theme.colors.warn} />
      </Card>
    </ScrollView>
  );
}
