import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, BookOpen, Trophy, Target } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const StudentProgress = () => {
  const subjects = [
    {
      name: "Data Structures",
      syllabus: 85,
      assignments: 9,
      totalAssignments: 10,
      grade: "A",
      topics: [
        { name: "Arrays and Linked Lists", completed: true },
        { name: "Stacks and Queues", completed: true },
        { name: "Trees and Graphs", completed: true },
        { name: "Hashing", completed: true },
        { name: "Advanced Data Structures", completed: false },
      ],
    },
    {
      name: "Algorithms",
      syllabus: 78,
      assignments: 8,
      totalAssignments: 10,
      grade: "B+",
      topics: [
        { name: "Sorting and Searching", completed: true },
        { name: "Divide and Conquer", completed: true },
        { name: "Dynamic Programming", completed: true },
        { name: "Greedy Algorithms", completed: false },
        { name: "Graph Algorithms", completed: false },
      ],
    },
    {
      name: "Database Systems",
      syllabus: 82,
      assignments: 7,
      totalAssignments: 8,
      grade: "A",
      topics: [
        { name: "SQL Basics", completed: true },
        { name: "Normalization", completed: true },
        { name: "Transactions", completed: true },
        { name: "Indexing", completed: true },
        { name: "NoSQL Databases", completed: false },
      ],
    },
    {
      name: "Web Development",
      syllabus: 90,
      assignments: 10,
      totalAssignments: 10,
      grade: "A+",
      topics: [
        { name: "HTML & CSS", completed: true },
        { name: "JavaScript Basics", completed: true },
        { name: "React Framework", completed: true },
        { name: "Backend Development", completed: true },
        { name: "Deployment", completed: true },
      ],
    },
  ];

  const overallProgress = Math.round(
    subjects.reduce((acc, s) => acc + s.syllabus, 0) / subjects.length
  );

  const achievements = [
    { title: "Perfect Attendance", description: "100% attendance in Database Systems", icon: Trophy },
    { title: "Assignment Champion", description: "Completed all Web Dev assignments", icon: Target },
    { title: "Top Performer", description: "Scored A+ in 2 subjects", icon: TrendingUp },
  ];

  return (
    <DashboardLayout role="student" title="Academic Progress">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Overall Syllabus Coverage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">Completed across all subjects</span>
                  <span className="text-3xl font-bold text-primary">{overallProgress}%</span>
                </div>
                <Progress value={overallProgress} className="h-3" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Assignment Completion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">Submitted assignments</span>
                  <span className="text-3xl font-bold text-accent">
                    {subjects.reduce((acc, s) => acc + s.assignments, 0)}/
                    {subjects.reduce((acc, s) => acc + s.totalAssignments, 0)}
                  </span>
                </div>
                <Progress
                  value={
                    (subjects.reduce((acc, s) => acc + s.assignments, 0) /
                      subjects.reduce((acc, s) => acc + s.totalAssignments, 0)) *
                    100
                  }
                  className="h-3"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {achievements.map((achievement, idx) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border-2 border-primary/20"
                  >
                    <Icon className="w-8 h-8 text-primary mb-2" />
                    <h4 className="font-semibold mb-1">{achievement.title}</h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {subjects.map((subject, idx) => (
          <Card key={idx}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{subject.name}</CardTitle>
                <Badge variant="default" className="text-lg px-4 py-1">
                  Grade: {subject.grade}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Syllabus Progress</p>
                    <div className="space-y-1">
                      <Progress value={subject.syllabus} className="h-2" />
                      <p className="text-xl font-bold">{subject.syllabus}%</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Assignments</p>
                    <div className="space-y-1">
                      <Progress
                        value={(subject.assignments / subject.totalAssignments) * 100}
                        className="h-2"
                      />
                      <p className="text-xl font-bold">
                        {subject.assignments}/{subject.totalAssignments}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-3">Topic Coverage</h4>
                  <div className="space-y-2">
                    {subject.topics.map((topic, topicIdx) => (
                      <div
                        key={topicIdx}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                      >
                        <span className="text-sm">{topic.name}</span>
                        <Badge variant={topic.completed ? "default" : "outline"}>
                          {topic.completed ? "Completed" : "In Progress"}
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

export default StudentProgress;
