import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { dbConnect } from "./service/mongo";
import { User } from "./models/user.model";
import bcrypt from "bcrypt";
import authConfig from "./auth.config";

async function refreshAccessToken(token) {
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: process.env.AUTH_GOOGLE_ID,
        client_secret: process.env.AUTH_GOOGLE_SECRET,
        grant_type: "refresh_token",
        refresh_token: token.refresh_token,
      }),
    });
    const refreshedTokens = await response.json();

    if (!response.ok) {
      throw refreshedTokens;
    }

    return {
      ...token,
      access_token: refreshedTokens.access_token,
      expires_at: Math.floor(Date.now() / 1000 + refreshedTokens.expires_in),
      refresh_token: refreshedTokens.refresh_token
        ? refreshedTokens.refresh_token
        : token.refresh_token,
    };
  } catch (error) {
    console.error("Token refresh error:", error);
    // Error হলে error flag সেট করুন
    return {
      ...token,
      error: "RefreshTokenError",
    };
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  trustHost: true,
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        if (credentials == null) return null;
        try {
          await dbConnect();
          const user = await User.findOne({ email: credentials.email });

          if (!user) {
            // এখানে এরর থ্রো না করে সরাসরি null দিন,
            // তাহলে NextAuth অটোমেটিক এটাকে 'CredentialsSignin' হিসেবে ধরবে
            return null;
          }

          const isMatch = await bcrypt.compare(
            credentials.password,
            user.password,
          );

          if (!isMatch) {
            return null; // পাসওয়ার্ড না মিললে null
          }

          console.log(user);

          return {
            id: user._id.toString(),
            name: `${user.first_name} ${user.last_name}`,
            role: user.role,
            image: user.image,
            email: user.email,
          };
        } catch (error) {
          console.error(error);
          throw new Error(error);
        }
      },
    }),
    Google({
      // Google requires "offline" access_type to provide a `refresh_token`
      authorization: { params: { access_type: "offline", prompt: "consent" } },
    }),
  ],

  callbacks: {
    async jwt({ token, user, account }) {
      // console.log("JWT token", JSON.stringify(token));
      // console.log("JWT Account", JSON.stringify(account));

      // Credentials = user or Google = account login
      if (account && user) {
        return {
          ...token,
          id: user.id,
          role: user.role || "student", // ডিফল্ট রোল যদি না থাকে
          access_token: account.access_token,
          expires_at: account.expires_at,
          refresh_token: account.refresh_token,
        };
      }

      // console.log(`Token Will Expire at ${new Date(token.expires_at)})`);

      // Access token এখনও valid
      if (Date.now() < token?.expires_at * 1000) {
        // console.log(`At ${new Date(Date.now())}, Using old access token`);

        // Subsequent logins, but the `access_token` is still valid
        return token;
      }

      // Access token expired - refresh করুন
      // console.log(`TokenExpired at ${new Date(Date.now())}`);
      if (token.refresh_token) {
        return await refreshAccessToken(token);
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      session.access_token = token.access_token;
      session.error = token.error;
      // console.log(`Returning Session: ${JSON.stringify(session)}`);

      return session;
    },
  },
});
