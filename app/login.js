import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../src/context/AuthContext";
import { useWallet } from "../src/context/WalletContext";
import { clampLimit, isValidPassword, MAX_LIMIT } from "../src/utils/auth";
import Field from "../src/components/Field";
import PrimaryButton from "../src/components/PrimaryButton";
import theme from "../src/theme";

export default function Login() {
  const router = useRouter();
  const { hasAccount, register, login } = useAuth();
  const { seed } = useWallet();
  const [apiKey, setApiKey] = useState("");
  const [password, setPassword] = useState("");
  const [limit, setLimit] = useState("");
  const [err, setErr] = useState("");
  const isReg = !hasAccount;

  async function onSubmit() {
    setErr("");
    if (!isValidPassword(password)) {
      setErr("비밀번호는 4~6자리 숫자입니다");
      return;
    }
    if (isReg) {
      const clamped = clampLimit(limit);
      if (clamped <= 0) {
        setErr("투자 한도를 입력하세요");
        return;
      }
      await register({ apiKey: apiKey.trim(), password, limit: clamped });
      await seed(clamped);
      router.replace("/(tabs)/garden");
    } else {
      const r = await login(password);
      if (!r.ok) {
        setErr(r.error);
        return;
      }
      router.replace("/(tabs)/garden");
    }
  }

  const clampedPreview = clampLimit(limit);
  const overLimit = Number(limit) > MAX_LIMIT;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.colors.base }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.lg,
          backgroundColor: theme.colors.base,
          flexGrow: 1,
          justifyContent: "center",
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          style={{
            fontFamily: theme.font.pixel,
            fontSize: theme.size.hero,
            color: theme.colors.brand,
            marginBottom: theme.spacing.md,
            includeFontPadding: false,
          }}
        >
          Bitfly
        </Text>
        <Text
          style={{
            fontFamily: theme.font.regular,
            color: theme.colors.sub,
            marginBottom: theme.spacing.lg,
          }}
        >
          {isReg ? "계정을 연동하고 홈 화면을 시작하세요" : "비밀번호로 로그인하세요"}
        </Text>

        {isReg && (
          <>
            <Field
              label="Bitfly API Key (선택)"
              value={apiKey}
              onChangeText={setApiKey}
              placeholder="Access Key"
              autoCapitalize="none"
            />
            <Field
              label="투자 한도 (원)"
              value={limit}
              onChangeText={setLimit}
              keyboardType="number-pad"
              placeholder="최대 5,000,000원"
              hint={`최대 한도 5,000,000원${overLimit ? ` · 입력값이 한도를 초과해 ${clampedPreview.toLocaleString()}원으로 제한됩니다` : ""}`}
            />
          </>
        )}

        <Field
          label="보안 비밀번호 (4~6자리)"
          value={password}
          onChangeText={setPassword}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
          placeholder="숫자 4~6자리"
        />

        {err ? (
          <Text
            style={{
              color: theme.colors.up,
              fontFamily: theme.font.regular,
              marginBottom: theme.spacing.md,
            }}
          >
            {err}
          </Text>
        ) : null}

        <PrimaryButton title={isReg ? "가입하고 시작하기" : "로그인"} onPress={onSubmit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
