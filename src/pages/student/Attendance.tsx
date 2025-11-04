import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, CheckCircle2, XCircle, Clock } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const StudentAttendance = () => {
  const subjects = [
    {
      name: "Data Structures",
      totalClasses: 42,
      attended: 39,
      percentage: 92.9,
      recentRecords: [
        { date: "Apr 10, 2024", status: "present" },
        { date: "Apr 8, 2024", status: "present" },
        { date: "Apr 5, 2024", status: "absent" },
        { date: "Apr 3, 2024", status: "present" },
        { date: "Apr 1, 2024", status: "present" },
      ],
    },
    {
      name: "Algorithms",
      totalClasses: 38,
      attended: 33,
      percentage: 86.8,
      recentRecords: [
        { date: "Apr 10, 2024", status: "present" },
        { date: "Apr 9, 2024", status: "absent" },
        { date: "Apr 6, 2024", status: "present" },
        { date: "Apr 4, 2024", status: "late" },
        { date: "Apr 2, 2024", status: "present" },
      ],
    },
    {
      name: "Database Systems",
      totalClasses: 45,
      attended: 43,
      percentage: 95.6,
      recentRecords: [
        { date: "Apr 10, 2024", status: "present" },
        { date: "Apr 8, 2024", status: "present" },
        { date: "Apr 5, 2024", status: "present" },
        { date: "Apr 3, 2024", status: "present" },
        { date: "Apr 1, 2024", status: "absent" },
      ],
    },
    {
      name: "Web Development",
      totalClasses: 36,
      attended: 32,
      percentage: 88.9,
      recentRecords: [
        { date: "Apr 9, 2024", status: "present" },
        { date: "Apr 7, 2024", status: "present" },
        { date: "Apr 4, 2024", status: "absent" },
        { date: "Apr 2, 2024", status: "present" },
        { date: "Mar 31, 2024", status: "present" },
      ],
    },
  ];

  const overallAttendance = Math.round(
    subjects.reduce((acc, s) => acc + s.percentage, 0) / subjects.length
  );

  return (
    <DashboardLayout role="student" title="My Attendance">
      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Overall Attendance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Your overall attendance across all subjects</p>
                <Progress value={overallAttendance} className="h-3 w-64" />
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold text-primary">{overallAttendance}%</div>
                <p className="text-sm text-muted-foreground mt-1">Requirement: 75%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {subjects.map((subject, idx) => (
          <Card key={idx}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{subject.name}</CardTitle>
                <Badge variant={subject.percentage >= 75 ? "default" : "destructive"}>
                  {subject.percentage.toFixed(1)}%
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    {subject.attended} out of {subject.totalClasses} classes attended
                  </span>
                  <span className="text-sm font-medium">
                    {subject.totalClasses - subject.attended} absent
                  </span>
                </div>
                <Progress value={subject.percentage} className="h-2" />

                <div className="mt-4">
                  <h4 className="text-sm font-semibold mb-3">Recent Attendance Records</h4>
                  <div className="space-y-2">
                    {subject.recentRecords.map((record, recordIdx) => (
                      <div
                        key={recordIdx}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          {record.status === "present" && (
                            <CheckCircle2 className="w-5 h-5 text-success" />
                          )}
                          {record.status === "absent" && (
                            <XCircle className="w-5 h-5 text-destructive" />
                          )}
                          {record.status === "late" && (
                            <Clock className="w-5 h-5 text-warning" />
                          )}
                          <span className="text-sm">{record.date}</span>
                        </div>
                        <Badge
                          variant={
                            record.status === "present"
                              ? "default"
                              : record.status === "late"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default StudentAttendance;
