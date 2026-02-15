import { compare } from "bcryptjs";
import { z } from "zod";
import type { AppEnv } from "@/lib/env";
import { getEnv } from "@/lib/env";

export const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(128),
});

export type AuthorizedUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export async function authorizeCredentials(
  credentials: unknown,
  appEnv: AppEnv = getEnv(),
): Promise<AuthorizedUser | null> {
  const parsedCredentials = credentialsSchema.safeParse(credentials);

  if (!parsedCredentials.success) {
    return null;
  }

  if (parsedCredentials.data.email !== appEnv.APP_USER_EMAIL.toLowerCase()) {
    return null;
  }

  const passwordOk = await compare(
    parsedCredentials.data.password,
    appEnv.APP_USER_PASSWORD_HASH,
  );

  if (!passwordOk) {
    return null;
  }

  return {
    id: "default-user",
    name: appEnv.APP_USER_NAME,
    email: appEnv.APP_USER_EMAIL,
    role: appEnv.APP_USER_ROLE,
  };
}
