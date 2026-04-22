import AppNavbar from "./_components/app-navbar";
import AppFooter from "./_components/app-footer";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppNavbar />
      <div className="flex-1">{children}</div>
      <AppFooter />
    </div>
  );
}
