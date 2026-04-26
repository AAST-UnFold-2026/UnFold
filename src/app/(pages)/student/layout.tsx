import StudentNavbar from "./_components/student-navbar";
import StudentFooter from "./_components/student-footer";

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 min-w-0 flex-col bg-background">
      <StudentNavbar />
      <div className="flex-1 pt-20">{children}</div>
      <StudentFooter />
    </div>
  );
}
