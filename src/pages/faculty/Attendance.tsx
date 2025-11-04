import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar, Save, UserCheck } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";

const Attendance = () => {
  const [selectedDate] = useState(new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }));
  
  const classes = [
    { id: 1, subject: "Data Structures", time: "9:00 AM - 10:00 AM", room: "CS-101" },
    { id: 2, subject: "Algorithms", time: "11:00 AM - 12:00 PM", room: "CS-102" },
    { id: 3, subject: "Database Systems", time: "2:00 PM - 3:00 PM", room: "CS-103" },
  ];

  const [selectedClass, setSelectedClass] = useState(classes[0].id);
  
  const students = [
    { id: 1, rollNo: "CS001", name: "Rahul Kumar", attendance: "Present" },
    { id: 2, rollNo: "CS002", name: "Priya Sharma", attendance: "Present" },
    { id: 3, rollNo: "CS003", name: "Anita Desai", attendance: "Absent" },
    { id: 4, rollNo: "CS004", name: "Amit Patel", attendance: "Present" },
    { id: 5, rollNo: "CS005", name: "Neha Singh", attendance: "Present" },
    { id: 6, rollNo: "CS006", name: "Vikram Reddy", attendance: "Present" },
    { id: 7, rollNo: "CS007", name: "Sneha Gupta", attendance: "Late" },
    { id: 8, rollNo: "CS008", name: "Arjun Mehta", attendance: "Present" },
    { id: 9, rollNo: "CS009", name: "Kavya Iyer", attendance: "Present" },
    { id: 10, rollNo: "CS010", name: "Rohan Das", attendance: "Absent" },
  ];

  const [attendance, setAttendance] = useState<Record<number, boolean>>(
    students.reduce((acc, student) => ({ ...acc, [student.id]: student.attendance === "Present" }), {})
  );

  const presentCount = Object.values(attendance).filter(Boolean).length;
  const attendancePercentage = Math.round((presentCount / students.length) * 100);

  return (
    <DashboardLayout role="faculty" title="Mark Attendance">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Today's Attendance</CardTitle>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {selectedDate}
                </p>
              </div>
              <Button className="gap-2">
                <Save className="w-4 h-4" />
                Save Attendance
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {classes.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClass(cls.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedClass === cls.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-muted/30 hover:bg-muted/50'
                  }`}
                >
                  <h3 className="font-semibold">{cls.subject}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{cls.time}</p>
                  <p className="text-xs text-muted-foreground">Room: {cls.room}</p>
                </button>
              ))}
            </div>

            <div className="bg-muted/30 p-4 rounded-lg mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <UserCheck className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance Summary</p>
                    <p className="text-xl font-bold">{presentCount}/{students.length} Present</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">{attendancePercentage}%</p>
                  <p className="text-xs text-muted-foreground">Overall</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {students.map((student) => (
                <div key={student.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors">
                  <div className="flex items-center gap-4">
                    <Checkbox
                      checked={attendance[student.id]}
                      onCheckedChange={(checked) =>
                        setAttendance({ ...attendance, [student.id]: !!checked })
                      }
                    />
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">Roll No: {student.rollNo}</p>
                    </div>
                  </div>
                  <Badge variant={attendance[student.id] ? "default" : "destructive"}>
                    {attendance[student.id] ? "Present" : "Absent"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Attendance;
