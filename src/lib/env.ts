import { z } from "zod";

const envSchema = z.object({
  AUTH_SECRET: z.string().min(32, "AUTH_SECRET minimal 32 karakter"),
  NEXTAUTH_URL: z.url("NEXTAUTH_URL harus URL valid"),
  APP_USER_EMAIL: z.email("APP_USER_EMAIL harus email valid"),
  APP_USER_NAME: z.string().min(2, "APP_USER_NAME minimal 2 karakter"),
  APP_USER_ROLE: z.string().min(2, "APP_USER_ROLE minimal 2 karakter"),
  APP_USER_PASSWORD_HASH: z
    .string()
    .regex(/^\$2[aby]\$.{56}$/, "APP_USER_PASSWORD_HASH harus hash bcrypt valid"),
});

export type AppEnv = z.infer<typeof envSchema>;

let cachedEnv: AppEnv | null = null;

function formatIssues(issues: z.ZodIssue[]): string {
  return issues
    .map((issue) => {
      const path = issue.path.join(".") || "env";
      return `- ${path}: ${issue.message}`;
    })
    .join("\n");
}

export function parseEnv(
  source: Record<string, string | undefined> = process.env,
): AppEnv {
  const result = envSchema.safeParse(source);

  if (!result.success) {
    throw new Error(`Environment variables tidak valid:\n${formatIssues(result.error.issues)}`);
  }

  return result.data;
}

export function getEnv(): AppEnv {
  if (!cachedEnv) {
    cachedEnv = parseEnv(process.env);
  }

  return cachedEnv;
}

export function resetEnvCache() {
  cachedEnv = null;
}

export function assertEnv() {
  getEnv();
}
