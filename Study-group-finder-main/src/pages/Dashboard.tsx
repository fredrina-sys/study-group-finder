import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Calendar, BookOpen, Settings, ExternalLink, UserPlus, Users as UsersIcon, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

// Dummy user data
const userData = {
  name: "Alex Johnson",
  email: "alex.johnson@university.edu",
  joinedGroups: [
    {
      id: "1",
      name: "Advanced JavaScript Study Circle",
      subject: "Computer Science",
      nextSession: "Tuesday, 6:00 PM",
      memberCount: 8,
      role: "Member"
    },
    {
      id: "2", 
      name: "Calculus II Problem Solving",
      subject: "Mathematics",
      nextSession: "Monday, 4:00 PM",
      memberCount: 6,
      role: "Member"
    }
  ],
  createdGroups: [
    {
      id: "7",
      name: "React Native Mobile Development",
      subject: "Computer Science", 
      nextSession: "Friday, 3:00 PM",
      memberCount: 4,
      role: "Creator"
    }
  ]
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const allGroups = [...userData.joinedGroups, ...userData.createdGroups];

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLeaveGroup = (groupId: string) => {
    console.log("Leaving group:", groupId);
    // TODO: API call to leave group
    // api.leaveGroup(groupId, user._id);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-xl text-muted-foreground">
            {user.role === 'learner' ? 'Ready to learn something new?' : 'Ready to share your knowledge?'}
          </p>
        </div>

        {/* User Info Card */}
        <Card className="gradient-card shadow-soft border-0 mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Role</p>
                <Badge variant="secondary" className="capitalize">{user.role}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">{user.role === 'learner' ? 'Learning' : 'Teaching'}</p>
                <div className="flex flex-wrap gap-1">
                  {(user.role === 'learner' ? user.interests : user.expertise)?.slice(0, 3).map((item: string) => (
                    <Badge key={item} variant="outline" className="text-xs">{item}</Badge>
                  ))}
                  {(user.role === 'learner' ? user.interests?.length : user.expertise?.length) > 3 && (
                    <Badge variant="outline" className="text-xs">+{(user.role === 'learner' ? user.interests?.length : user.expertise?.length) - 3} more</Badge>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Member since</p>
                <p className="text-sm font-medium">{new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="gradient-card shadow-soft border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{allGroups.length}</div>
                  <div className="text-sm text-muted-foreground">Total Groups</div>
                </CardContent>
              </Card>
              
              <Card className="gradient-card shadow-soft border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">4</div>
                  <div className="text-sm text-muted-foreground">Sessions This Week</div>
                </CardContent>
              </Card>
              
              <Card className="gradient-card shadow-soft border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">3</div>
                  <div className="text-sm text-muted-foreground">Subjects</div>
                </CardContent>
              </Card>
            </div>

            {/* My Groups */}
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    My Study Groups
                  </span>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/groups" className="flex items-center gap-2">
                      <UserPlus className="w-4 h-4" />
                      Join More Groups
                    </Link>
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allGroups.map((group) => (
                    <div key={group.id} className="flex items-center justify-between p-4 rounded-lg border border-border/50 glass">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">{group.name}</h3>
                          <Badge 
                            variant={group.role === "Creator" ? "default" : "secondary"}
                            className={group.role === "Creator" ? "gradient-primary text-white" : ""}
                          >
                            {group.role}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            {group.subject}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {group.nextSession}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {group.memberCount} members
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                        {group.role === "Creator" ? (
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4" />
                          </Button>
                        ) : (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleLeaveGroup(group.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            Leave
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle className="text-center">Profile</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{user.name?.substring(0, 2).toUpperCase()}</span>
                </div>
                <h3 className="font-semibold text-foreground">{user.name}</h3>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="hero" size="sm" className="w-full justify-start" asChild>
                  <Link to="/create">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Create New Group
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                  <Link to="/groups">
                    <Users className="w-4 h-4 mr-2" />
                    Browse Groups
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                  <Link to="/calendar">
                    <Calendar className="w-4 h-4 mr-2" />
                    View Calendar
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                  <Link to="/group/1">
                    <UsersIcon className="w-4 h-4 mr-2" />
                    TEST: View Group 1
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                  <Link to="/chat/1">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    TEST: Chat Group 1
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Sessions */}
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle>Upcoming Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg glass border border-border/50">
                    <div className="font-medium text-sm text-foreground">JavaScript Study</div>
                    <div className="text-xs text-muted-foreground">Today, 6:00 PM</div>
                  </div>
                  <div className="p-3 rounded-lg glass border border-border/50">
                    <div className="font-medium text-sm text-foreground">Calculus II</div>
                    <div className="text-xs text-muted-foreground">Tomorrow, 4:00 PM</div>
                  </div>
                  <div className="p-3 rounded-lg glass border border-border/50">
                    <div className="font-medium text-sm text-foreground">React Native</div>
                    <div className="text-xs text-muted-foreground">Friday, 3:00 PM</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;