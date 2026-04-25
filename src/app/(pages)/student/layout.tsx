import StudentNavbar from "./_components/student-navbar";
import StudentFooter from "./_components/student-footer";
import StudentPageWrapper from "./_components/student-page-wrapper";
import CommandPalette from "./_components/command-palette";

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 min-w-0 flex-col bg-background">
      <StudentNavbar />
      <div className="flex-1">
        <StudentPageWrapper>{children}</StudentPageWrapper>
      </div>
      <StudentFooter />
      <CommandPalette />
    </div>
  );
}
