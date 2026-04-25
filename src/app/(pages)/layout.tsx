import { SmoothPageWrapper } from "./_components/smooth-page-wrapper";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1">
        <SmoothPageWrapper>{children}</SmoothPageWrapper>
      </div>
    </div>
  );
}
