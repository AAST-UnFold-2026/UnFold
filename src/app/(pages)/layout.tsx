import AppNavbar from "@/components/common/app-navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppNavbar />
      <main>{children}</main>
    </>
  );
}
