import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Calendar, TrendingUp, Users, BookOpen, Activity } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Progress } from "@/components/ui/progress";

const Reports = () => {
  const attendanceData = [
    { department: "Computer Science", avgAttendance: 92, totalStudents: 245 },
    { department: "Electronics", avgAttendance: 88, totalStudents: 198 },
    { department: "Mechanical", avgAttendance: 85, totalStudents: 210 },
    { department: "Civil", avgAttendance: 90, totalStudents: 180 },
    { department: "Mathematics", avgAttendance: 94, totalStudents: 156 },
  ];

  const syllabusProgress = [
    { subject: "Data Structures", faculty: "Dr. John Smith", completion: 78, classes: 42 },
    { subject: "Algorithms", faculty: "Prof. Sarah Johnson", completion: 82, classes: 38 },
    { subject: "Database Systems", faculty: "Dr. Michael Chen", completion: 75, classes: 45 },
    { subject: "Web Development", faculty: "Prof. David Lee", completion: 88, classes: 36 },
    { subject: "Machine Learning", faculty: "Dr. John Smith", completion: 65, classes: 28 },
  ];

  return (
    <DashboardLayout role="admin" title="Reports & Analytics">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Overall Attendance
              </CardTitle>
              <TrendingUp className="w-5 h-5 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">89.8%</div>
              <p className="text-sm text-muted-foreground mt-1">
                +2.4% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg. Syllabus Progress
              </CardTitle>
              <BookOpen className="w-5 h-5 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">77.6%</div>
              <p className="text-sm text-muted-foreground mt-1">
                Across all departments
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Students
              </CardTitle>
              <Users className="w-5 h-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">989</div>
              <p className="text-sm text-muted-foreground mt-1">
                Out of 1,234 enrolled
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Department-wise Attendance</CardTitle>
            <Button className="gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceData.map((dept, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{dept.department}</span>
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span>{dept.totalStudents} students</span>
                      <span className="font-semibold text-foreground">{dept.avgAttendance}%</span>
                    </div>
                  </div>
                  <Progress value={dept.avgAttendance} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Syllabus Completion Status</CardTitle>
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              View Schedule
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {syllabusProgress.map((item, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{item.subject}</h3>
                      <p className="text-sm text-muted-foreground">{item.faculty}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{item.completion}%</div>
                      <p className="text-xs text-muted-foreground">{item.classes} classes</p>
                    </div>
                  </div>
                  <Progress value={item.completion} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Reports;
