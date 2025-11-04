import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Search, Edit, Trash2, Mail, Phone } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";

const Users = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const users = [
    { id: 1, name: "Dr. John Smith", role: "Faculty", email: "john.smith@edu.in", phone: "+91 98765 43210", status: "Active", department: "Computer Science" },
    { id: 2, name: "Prof. Sarah Johnson", role: "Faculty", email: "sarah.j@edu.in", phone: "+91 98765 43211", status: "Active", department: "Mathematics" },
    { id: 3, name: "Rahul Kumar", role: "Student", email: "rahul.k@student.edu.in", phone: "+91 98765 43212", status: "Active", department: "Computer Science" },
    { id: 4, name: "Priya Sharma", role: "Student", email: "priya.s@student.edu.in", phone: "+91 98765 43213", status: "Active", department: "Electronics" },
    { id: 5, name: "Dr. Michael Chen", role: "Faculty", email: "michael.c@edu.in", phone: "+91 98765 43214", status: "Active", department: "Physics" },
    { id: 6, name: "Anita Desai", role: "Student", email: "anita.d@student.edu.in", phone: "+91 98765 43215", status: "Inactive", department: "Computer Science" },
    { id: 7, name: "Prof. David Lee", role: "Faculty", email: "david.l@edu.in", phone: "+91 98765 43216", status: "Active", department: "Chemistry" },
    { id: 8, name: "Amit Patel", role: "Student", email: "amit.p@student.edu.in", phone: "+91 98765 43217", status: "Active", department: "Mechanical" },
  ];

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout role="admin" title="User Management">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Users</CardTitle>
              <Button className="gap-2">
                <UserPlus className="w-4 h-4" />
                Add New User
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="space-y-3">
              {filteredUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div>
                      <h3 className="font-semibold">{user.name}</h3>
                      <Badge variant={user.role === "Faculty" ? "default" : "secondary"} className="mt-1">
                        {user.role}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      {user.phone}
                    </div>
                    <div className="text-sm">
                      <p className="font-medium">{user.department}</p>
                      <Badge variant={user.status === "Active" ? "default" : "outline"} className="mt-1">
                        {user.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button size="icon" variant="ghost">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost">
                      <Trash2 className="w-4 h-4" />
                    </Button>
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

export default Users;
