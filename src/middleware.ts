import { withAuth } from "next-auth/middleware";
import { getEnv } from "@/lib/env";

const appEnv = getEnv();

export default withAuth({
  pages: {
    signIn: "/login",
  },
  secret: appEnv.AUTH_SECRET,
});

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/api/profile"],
};
