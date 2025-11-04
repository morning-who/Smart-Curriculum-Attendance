import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, LogOut, Home, Users, BookOpen, Calendar, BarChart3 } from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "admin" | "faculty" | "student";
  title: string;
}

const DashboardLayout = ({ children, role, title }: DashboardLayoutProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  const navItems = role === "admin" ? [
    { label: "Dashboard", icon: Home, path: "/admin" },
    { label: "Users", icon: Users, path: "/admin/users" },
    { label: "Reports", icon: BarChart3, path: "/admin/reports" },
  ] : role === "faculty" ? [
    { label: "Dashboard", icon: Home, path: "/faculty" },
    { label: "Attendance", icon: Calendar, path: "/faculty/attendance" },
    { label: "Curriculum", icon: BookOpen, path: "/faculty/curriculum" },
  ] : [
    { label: "Dashboard", icon: Home, path: "/student" },
    { label: "Attendance", icon: Calendar, path: "/student/attendance" },
    { label: "Progress", icon: BarChart3, path: "/student/progress" },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="bg-card border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Smart Curriculum</h1>
              <p className="text-xs text-muted-foreground">
                {role.charAt(0).toUpperCase() + role.slice(1)} Portal
              </p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Button
                  key={index}
                  variant="ghost"
                  className="gap-2"
                  onClick={() => navigate(item.path)}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              );
            })}
          </nav>
          <Button variant="ghost" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="text-muted-foreground">Welcome back! Here's your overview.</p>
        </div>
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
