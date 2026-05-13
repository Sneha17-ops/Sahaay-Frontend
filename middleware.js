import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/ambulance-map(.*)",
  "/ambulance-tracking(.*)",
  "/fire-truck-map(.*)",
  "/fire-truck-tracking(.*)",
  "/helicopter-map(.*)",
  "/helicopter-tracking(.*)",
  "/agency-dashboard(.*)",
  "/agency-network(.*)",
  "/analytics(.*)",
  "/emergency-coordination(.*)",
  "/incidents(.*)",
  "/profile(.*)"
]);

export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req)) {
    auth().protect();
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
