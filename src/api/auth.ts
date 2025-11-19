import type { LoginFormValues } from "@/validation/loginSchema";

export const fakeLogin = (data: LoginFormValues): Promise<{ ok: boolean }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Fake request:", data);
      resolve({ ok: true });
    }, 1500);
  });
};