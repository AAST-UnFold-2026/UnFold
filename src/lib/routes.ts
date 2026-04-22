export type AppRole = "student" | "company" | "admin" | string | null | undefined;

export function getDashboardRoute(role: AppRole): string {
  return role === "company" ? "/company/dashboard" : "/student/dashboard";
}

export function getProfileRoute(role: AppRole): string {
  return role === "company" ? "/company/profile" : "/student/profile";
}

export function getSettingsRoute(role: AppRole): string {
  // Settings route does not exist yet; route to profile for now.
  return getProfileRoute(role);
}
