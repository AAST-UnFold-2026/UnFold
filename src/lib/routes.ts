export type AppRole = "student" | "company" | "company_member" | "admin" | string | null | undefined;

export function getDashboardRoute(role: AppRole): string {
  if (role === "admin") return "/admin/dashboard";
  if (role === "company" || role === "company_member") return "/company/dashboard";
  return "/student/dashboard";
}

export function getProfileRoute(role: AppRole): string {
  if (role === "admin") return "/admin/profile";
  if (role === "company" || role === "company_member") return "/company/profile";
  return "/student/profile";
}

export function getSettingsRoute(role: AppRole): string {
  if (role === "admin") return "/admin/settings";
  if (role === "company" || role === "company_member") return "/company/settings";
  return "/student/settings";
}

export function getProjectsRoute(role: AppRole): string {
  if (role === "student") return "/student/projects";
  return "/projects";
}
