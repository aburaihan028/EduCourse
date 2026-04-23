const authConfig = {
  providers: [],
};

export default authConfig;
// or
// const authConfig = {
//   providers: [], // auth.js-এ Credentials যোগ হবে
//   pages: {
//     signIn: "/login", // default NextAuth login page override
//   },
//   callbacks: {
//     authorized({ auth, request: { nextUrl } }) {
//       const isLoggedIn = !!auth?.user;
//       const protectedRoutes = ["/account", "/certificate"];
//       const isProtected = protectedRoutes.some((r) =>
//         nextUrl.pathname.startsWith(r),
//       );

//       if (isProtected && !isLoggedIn) return false; // → /login এ redirect
//       return true;
//     },
//   },
// };

// export default authConfig;
