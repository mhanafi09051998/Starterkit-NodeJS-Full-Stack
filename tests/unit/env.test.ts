import { describe, expect, it } from "vitest";
import { parseEnv } from "@/lib/env";

describe("parseEnv", () => {
  it("berhasil mem-parse environment yang valid", () => {
    const env = parseEnv({
      AUTH_SECRET: "starterkit-auth-secret-32-chars-minimum-value-1234567890",
      NEXTAUTH_URL: "http://localhost:3000",
      APP_USER_EMAIL: "admin@example.com",
      APP_USER_NAME: "Admin",
      APP_USER_ROLE: "admin",
      APP_USER_PASSWORD_HASH:
        "$2b$10$QHIh76LcSFNJRehM8PNIT.O/SCzDWGNo3E9l3OC2GZwHeB4CBXhfq",
    });

    expect(env.APP_USER_EMAIL).toBe("admin@example.com");
  });

  it("gagal jika ada field wajib yang invalid", () => {
    expect(() =>
      parseEnv({
        AUTH_SECRET: "short-secret",
        NEXTAUTH_URL: "invalid-url",
        APP_USER_EMAIL: "bukan-email",
        APP_USER_NAME: "A",
        APP_USER_ROLE: "x",
        APP_USER_PASSWORD_HASH: "invalid-hash",
      }),
    ).toThrowError("Environment variables tidak valid");
  });
});
