import authConfig from "./auth.config";
import NextAuth from "next-auth";
import { PUBLIC_ROUTES, ROOT, LOGIN } from "./lib/route";

// Wrapped proxy option
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;

  const isAuthenticated = !!req.auth;

  console.log(isAuthenticated, nextUrl.pathname);

  const isPublicRoute =
    PUBLIC_ROUTES.find((route) => nextUrl.pathname.startsWith(route)) ||
    nextUrl.pathname === ROOT;

  console.log({ isPublicRoute });

  if (!isAuthenticated && !isPublicRoute)
    return Response.redirect(new URL(LOGIN, nextUrl));
});
// // Optionally, don't invoke Proxy on some paths
export const config = {
  // ক্যাটাগরি ইমেজ এবং আইকন যাতে ব্লক না হয় সেজন্য ম্যাচার আপডেট
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};

// or
// import NextAuth from "next-auth";
// import authConfig from "./auth.config";

// const { auth } = NextAuth(authConfig);
// export default auth;

// export const config = {
//   matcher: [
//     // // শুধু এই routes এ middleware চলবে
//     // "/account/:path*",
//     // "/certificate/:path*",
//     // static files বাদ দাও
//     "/((?!api|_next/static|_next/image|favicon.ico).*)",
//   ],
// };
