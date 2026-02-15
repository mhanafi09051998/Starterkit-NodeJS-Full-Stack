import { hashSync } from "bcryptjs";
import { describe, expect, it } from "vitest";
import { authorizeCredentials } from "@/lib/auth/credentials";
import type { AppEnv } from "@/lib/env";

const appEnv: AppEnv = {
  AUTH_SECRET: "starterkit-auth-secret-32-chars-minimum-value-1234567890",
  NEXTAUTH_URL: "http://localhost:3000",
  APP_USER_EMAIL: "admin@example.com",
  APP_USER_NAME: "Admin",
  APP_USER_ROLE: "admin",
  APP_USER_PASSWORD_HASH: hashSync("Starterkit123!", 10),
};

describe("authorizeCredentials", () => {
  it("menolak kredensial dengan format email invalid", async () => {
    const result = await authorizeCredentials(
      {
        email: "invalid-email",
        password: "Starterkit123!",
      },
      appEnv,
    );

    expect(result).toBeNull();
  });

  it("menolak password yang salah", async () => {
    const result = await authorizeCredentials(
      {
        email: "admin@example.com",
        password: "WrongPassword123!",
      },
      appEnv,
    );

    expect(result).toBeNull();
  });

  it("mengembalikan user jika kredensial valid", async () => {
    const result = await authorizeCredentials(
      {
        email: "admin@example.com",
        password: "Starterkit123!",
      },
      appEnv,
    );

    expect(result).toEqual({
      id: "default-user",
      name: "Admin",
      email: "admin@example.com",
      role: "admin",
    });
  });
});
