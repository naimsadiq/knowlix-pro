import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    GoogleProvider({ clientId: process.env.GOOGLE_CLIENT_ID || "", clientSecret: process.env.GOOGLE_CLIENT_SECRET || "" }),
    CredentialsProvider({
      name: "Credentials",
      credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
      async authorize(credentials) {
        if (credentials.email === "admin@knowlix.com" && credentials.password === "123456") {
          return { id: "1", name: "Admin User", email: "admin@knowlix.com", role: "admin" };
        }
        return null;
      },
    }),
  ],
  pages: { signIn: "/login" },
  callbacks: { async session({ session, token }) { if(token) session.user.id = token.sub; return session; } }
});
export { handler as GET, handler as POST };