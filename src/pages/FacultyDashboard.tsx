import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, BookOpen, Calendar, Upload, UserCheck, BarChart3 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useNavigate } from "react-router-dom";

const FacultyDashboard = () => {
  const navigate = useNavigate();
  
  const todayClasses = [
    { time: "9:00 AM", subject: "Data Structures", room: "CS-101", students: 45 },
    { time: "11:00 AM", subject: "Algorithms", room: "CS-102", students: 38 },
    { time: "2:00 PM", subject: "Database Systems", room: "CS-103", students: 42 },
  ];

  const quickActions = [
    { label: "Mark Attendance", icon: UserCheck, variant: "default" as const, path: "/faculty/attendance" },
    { label: "Update Syllabus", icon: BookOpen, variant: "secondary" as const, path: "/faculty/curriculum" },
    { label: "Upload Schedule", icon: Upload, variant: "outline" as const, path: "/faculty" },
    { label: "View Analytics", icon: BarChart3, variant: "outline" as const, path: "/faculty" },
  ];

  return (
    <DashboardLayout role="faculty" title="Faculty Dashboard">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Today's Classes
              </CardTitle>
              <Calendar className="w-5 h-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">3</div>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Attendance Marked
              </CardTitle>
              <CheckCircle className="w-5 h-5 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2/3</div>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Syllabus Progress
              </CardTitle>
              <BookOpen className="w-5 h-5 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">78%</div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button 
                    key={index} 
                    variant={action.variant} 
                    className="h-auto py-4 flex flex-col gap-2"
                    onClick={() => navigate(action.path)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm">{action.label}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayClasses.map((classItem, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center text-primary-foreground font-semibold">
                      {classItem.time.split(" ")[0]}
                    </div>
                    <div>
                      <h3 className="font-semibold">{classItem.subject}</h3>
                      <p className="text-sm text-muted-foreground">
                        Room: {classItem.room} • {classItem.students} students
                      </p>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => navigate("/faculty/attendance")}>
                    <UserCheck className="w-4 h-4 mr-2" />
                    Mark Attendance
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FacultyDashboard;
