import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { loginSchema, LoginBody, DemoRole, LoginData } from "@repo/schema";
import { useDemoLogin, useLogin } from "@repo/operations";
import { useAuth } from "@/context/auth-context";
import type { ApiErrorResponse } from "@repo/api-client";
import { Routes } from "@/constants/routes";
import { theme } from "@/constants";
import Button from "@/components/ui/button";
import FormInput from "@/components/ui/form-input";
import { Images } from "@/assets/images";

const DEMO_ROLE_OPTIONS: { role: DemoRole; label: string }[] = [
  { role: "ADMIN", label: "Admin" },
  { role: "GUARD", label: "Guard" },
  { role: "RESIDENTS", label: "Resident" },
];

const SHOW_DEMO_LOGIN = process.env.EXPO_PUBLIC_ENABLE_DEMO_LOGIN !== "false";

export default function LoginScreen() {
  const router = useRouter();
  const { mutate: login, isPending: isSubmitting } = useLogin();
  const { mutate: demoLogin, isPending: isDemoSubmitting } = useDemoLogin();
  const [activeDemoRole, setActiveDemoRole] = useState<DemoRole | null>(null);
  const { signIn } = useAuth();

  const methods = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { handleSubmit } = methods;

  const handleAuthSuccess = async (res: LoginData) => {
    await signIn(res.accessToken, res.refreshToken, res.isSocietyCreated);
    if (res.isSocietyCreated) {
      router.replace("/");
    } else {
      router.replace(Routes.Onboarding.SetupSociety);
    }
  };

  const onSubmit = (data: LoginBody) => {
    login(data, {
      onSuccess: handleAuthSuccess,
      onError: (err) => {
        const apiError = err as unknown as ApiErrorResponse;
        const isUnverified =
          apiError.status === 401 &&
          (apiError.data as { emailVerified?: boolean })?.emailVerified === false;

        if (isUnverified) {
          router.push({ pathname: Routes.Auth.Verify, params: { email: data.email } });
          return;
        }
      },
    });
  };

  const handleDemoLogin = (role: DemoRole) => {
    setActiveDemoRole(role);
    demoLogin(
      { role },
      {
        onSuccess: handleAuthSuccess,
        onSettled: () => setActiveDemoRole(null),
      },
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Image source={Images.iconFull} style={styles.logo} resizeMode="contain" />
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to manage your apartment community</Text>
        </View>

        <FormProvider {...methods}>
          <View style={styles.form}>
            <FormInput
              name="email"
              label="Email Address"
              placeholder="Enter your registered email"
              keyboardType="email-address"
              required
            />

            <FormInput
              name="password"
              label="Password"
              placeholder="Enter your password"
              secureTextEntry
              showToggle
              required
            />

            <Button
              onPress={handleSubmit(onSubmit)}
              style={styles.submitButton}
              disabled={isSubmitting}
              loading={isSubmitting}
            >
              Log In
            </Button>

            <TouchableOpacity
              onPress={() => router.push(Routes.Auth.ForgotPassword)}
              style={styles.forgotPassword}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {SHOW_DEMO_LOGIN && (
              <View style={styles.demoSection}>
                <Text style={styles.demoLabel}>Quick Demo Login</Text>
                <View style={styles.demoButtons}>
                  {DEMO_ROLE_OPTIONS.map(({ role, label }) => (
                    <Button
                      key={role}
                      variant="outline"
                      size="sm"
                      onPress={() => handleDemoLogin(role)}
                      disabled={isSubmitting || isDemoSubmitting}
                      loading={activeDemoRole === role}
                      style={styles.demoButton}
                    >
                      {label}
                    </Button>
                  ))}
                </View>
              </View>
            )}
          </View>
        </FormProvider>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Are you a Society Head? </Text>
          <Text style={styles.linkText} onPress={() => router.push(Routes.Auth.Register)}>
            Register Society
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingHorizontal: theme.spacing.xxl,
    paddingTop: theme.spacing.section * 1.5,
    paddingBottom: theme.spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: theme.spacing.xxl,
  },
  logo: {
    width: 140,
    height: 140,
    borderRadius: 40,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: 32,
    fontWeight: theme.fontWeights.extrabold,
    color: theme.colors.text,
    textAlign: "center",
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
  form: {
    width: "100%",
  },
  submitButton: {
    marginTop: theme.spacing.md,
    height: 52,
  },
  forgotPassword: {
    alignItems: "center",
    marginTop: theme.spacing.md,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    textDecorationLine: "underline",
  },
  demoSection: {
    marginTop: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  demoLabel: {
    fontSize: 12,
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.textSecondary,
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: theme.spacing.sm,
  },
  demoButtons: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  demoButton: {
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: theme.spacing.xxl,
  },
  footerText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  linkText: {
    fontSize: 14,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    textDecorationLine: "underline",
  },
});
