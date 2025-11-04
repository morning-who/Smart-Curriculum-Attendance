import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar, BookOpen, TrendingUp, Activity } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const StudentDashboard = () => {
  const subjects = [
    { name: "Data Structures", attendance: 92, progress: 85 },
    { name: "Algorithms", attendance: 88, progress: 78 },
    { name: "Database Systems", attendance: 95, progress: 82 },
    { name: "Web Development", attendance: 90, progress: 90 },
  ];

  const upcomingActivities = [
    { title: "Mid-term Exam - Data Structures", date: "March 25, 2024", type: "exam" },
    { title: "Project Submission - Web Dev", date: "March 28, 2024", type: "assignment" },
    { title: "Guest Lecture - AI & ML", date: "March 30, 2024", type: "event" },
  ];

  return (
    <DashboardLayout role="student" title="Student Dashboard">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Overall Attendance
              </CardTitle>
              <Calendar className="w-5 h-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">91.2%</div>
              <Progress value={91.2} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Syllabus Coverage
              </CardTitle>
              <BookOpen className="w-5 h-5 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">83.8%</div>
              <Progress value={83.8} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Activities Attended
              </CardTitle>
              <Activity className="w-5 h-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12/15</div>
              <p className="text-sm text-muted-foreground mt-1">This semester</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Subject-wise Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {subjects.map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{subject.name}</span>
                    <span className="text-muted-foreground">
                      Attendance: {subject.attendance}% • Progress: {subject.progress}%
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Progress value={subject.attendance} className="h-2" />
                    </div>
                    <div>
                      <Progress value={subject.progress} className="h-2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Upcoming Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    activity.type === 'exam' ? 'bg-destructive/10' :
                    activity.type === 'assignment' ? 'bg-primary/10' :
                    'bg-accent/10'
                  }`}>
                    <TrendingUp className={`w-6 h-6 ${
                      activity.type === 'exam' ? 'text-destructive' :
                      activity.type === 'assignment' ? 'text-primary' :
                      'text-accent'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{activity.title}</h3>
                    <p className="text-sm text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
