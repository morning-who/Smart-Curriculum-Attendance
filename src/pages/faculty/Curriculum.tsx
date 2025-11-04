import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Plus, Edit, CheckCircle2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

const Curriculum = () => {
  const subjects = [
    {
      name: "Data Structures",
      totalTopics: 12,
      completedTopics: 9,
      topics: [
        { name: "Arrays and Strings", status: "completed", date: "Jan 15, 2024" },
        { name: "Linked Lists", status: "completed", date: "Jan 22, 2024" },
        { name: "Stacks and Queues", status: "completed", date: "Feb 5, 2024" },
        { name: "Trees and Graphs", status: "completed", date: "Feb 19, 2024" },
        { name: "Hashing", status: "completed", date: "Mar 4, 2024" },
        { name: "Heaps", status: "completed", date: "Mar 11, 2024" },
        { name: "Binary Search Trees", status: "completed", date: "Mar 18, 2024" },
        { name: "AVL Trees", status: "completed", date: "Mar 25, 2024" },
        { name: "B-Trees", status: "completed", date: "Apr 1, 2024" },
        { name: "Graph Algorithms", status: "in-progress", date: "Apr 8, 2024" },
        { name: "Dynamic Programming", status: "pending", date: "Scheduled: Apr 15" },
        { name: "Greedy Algorithms", status: "pending", date: "Scheduled: Apr 22" },
      ],
    },
    {
      name: "Algorithms",
      totalTopics: 10,
      completedTopics: 8,
      topics: [
        { name: "Sorting Algorithms", status: "completed", date: "Jan 10, 2024" },
        { name: "Searching Algorithms", status: "completed", date: "Jan 17, 2024" },
        { name: "Divide and Conquer", status: "completed", date: "Jan 24, 2024" },
        { name: "Greedy Approach", status: "completed", date: "Feb 7, 2024" },
        { name: "Dynamic Programming", status: "completed", date: "Feb 21, 2024" },
        { name: "Backtracking", status: "completed", date: "Mar 6, 2024" },
        { name: "Branch and Bound", status: "completed", date: "Mar 20, 2024" },
        { name: "String Matching", status: "completed", date: "Apr 3, 2024" },
        { name: "NP-Completeness", status: "in-progress", date: "Apr 10, 2024" },
        { name: "Approximation Algorithms", status: "pending", date: "Scheduled: Apr 17" },
      ],
    },
  ];

  return (
    <DashboardLayout role="faculty" title="Curriculum Management">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Syllabus Progress Overview</CardTitle>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add New Topic
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {subjects.map((subject, idx) => {
                const progress = Math.round((subject.completedTopics / subject.totalTopics) * 100);
                return (
                  <div key={idx} className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{subject.name}</h3>
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">{subject.completedTopics}/{subject.totalTopics} topics</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <p className="text-2xl font-bold text-primary">{progress}%</p>
                    </div>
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
                <CardTitle>{subject.name} - Topic Details</CardTitle>
                <Button variant="outline" size="sm" className="gap-2">
                  <Edit className="w-4 h-4" />
                  Update Progress
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {subject.topics.map((topic, topicIdx) => (
                  <div
                    key={topicIdx}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                      topic.status === 'completed'
                        ? 'bg-success/5 border-success/20'
                        : topic.status === 'in-progress'
                        ? 'bg-primary/5 border-primary/20'
                        : 'bg-muted/30 border-border'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {topic.status === 'completed' && (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      )}
                      {topic.status === 'in-progress' && (
                        <div className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                      )}
                      {topic.status === 'pending' && (
                        <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                      )}
                      <div>
                        <h4 className="font-medium">{topic.name}</h4>
                        <p className="text-sm text-muted-foreground">{topic.date}</p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        topic.status === 'completed'
                          ? 'default'
                          : topic.status === 'in-progress'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {topic.status === 'completed'
                        ? 'Completed'
                        : topic.status === 'in-progress'
                        ? 'In Progress'
                        : 'Pending'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Curriculum;
