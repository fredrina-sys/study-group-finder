import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { StudyGroupCard } from "@/components/StudyGroupCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

// Dummy data for study groups
const studyGroups = [
  {
    id: "1",
    name: "Advanced JavaScript Study Circle",
    subject: "Computer Science",
    description: "Weekly sessions focusing on ES6+, async programming, and modern frameworks. Perfect for students preparing for technical interviews.",
    memberCount: 8,
    maxMembers: 12,
    schedule: "Tuesdays & Thursdays, 6-8 PM",
    location: "Library Room 204",
    rating: 4.8,
    tags: ["JavaScript", "React", "Node.js", "Interview Prep"]
  },
  {
    id: "2",
    name: "Calculus II Problem Solving",
    subject: "Mathematics",
    description: "Collaborative problem-solving sessions for Calc II. We work through challenging integrals and series together.",
    memberCount: 6,
    maxMembers: 8,
    schedule: "Mondays & Wednesdays, 4-6 PM",
    location: "Math Building Room 301",
    rating: 4.9,
    tags: ["Calculus", "Integration", "Series", "Problem Solving"]
  },
  {
    id: "3",
    name: "Psychology Research Methods",
    subject: "Psychology",
    description: "Study group for students in PSY 301. We review statistical methods, research design, and prepare for exams together.",
    memberCount: 10,
    maxMembers: 10,
    schedule: "Saturdays, 2-5 PM",
    location: "Psychology Building Lounge",
    rating: 4.6,
    tags: ["Statistics", "Research Design", "SPSS", "APA Style"]
  },
  {
    id: "4",
    name: "Organic Chemistry Lab Group",
    subject: "Chemistry",
    description: "Practice lab techniques, review mechanisms, and prepare for organic chemistry exams. Lab partner matching available.",
    memberCount: 5,
    maxMembers: 12,
    schedule: "Fridays, 3-6 PM",
    location: "Chemistry Lab Building",
    rating: 4.7,
    tags: ["Organic Chemistry", "Lab Techniques", "Mechanisms", "Synthesis"]
  },
  {
    id: "5",
    name: "Spanish Conversation Practice",
    subject: "Languages",
    description: "Improve your Spanish speaking skills in a supportive environment. All levels welcome, from beginner to advanced.",
    memberCount: 7,
    maxMembers: 15,
    schedule: "Wednesdays, 7-8:30 PM",
    location: "Language Center Room 105",
    rating: 4.5,
    tags: ["Spanish", "Conversation", "Speaking Practice", "All Levels"]
  },
  {
    id: "6",
    name: "Data Structures & Algorithms",
    subject: "Computer Science",
    description: "Tackle LeetCode problems and master algorithms together. Great for coding interviews and CS fundamentals.",
    memberCount: 9,
    maxMembers: 10,
    schedule: "Daily, 8-10 PM",
    location: "Computer Lab 3B",
    rating: 4.9,
    tags: ["Algorithms", "Data Structures", "LeetCode", "Coding Interviews"]
  }
];

const subjects = ["All", "Computer Science", "Mathematics", "Psychology", "Chemistry", "Languages"];

const Groups = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const { user } = useAuth();
  const navigate = useNavigate();

  const filteredGroups = studyGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubject = selectedSubject === "All" || group.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const handleJoinGroup = (groupId: string) => {
    if (!user) {
      toast.error('Please login to join groups');
      navigate('/login');
      return;
    }
    
    console.log("Joining group:", groupId);
    toast.success('Successfully joined the group!');
    // TODO: API call to join group
    // api.joinGroup(groupId, user._id);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent mb-4">
            Study Groups
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover and join study groups that match your academic interests and schedule
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search groups, subjects, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 shadow-soft"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {subjects.map((subject) => (
              <Badge
                key={subject}
                variant={selectedSubject === subject ? "default" : "outline"}
                className="cursor-pointer transition-smooth hover:scale-105"
                onClick={() => setSelectedSubject(subject)}
              >
                {subject}
              </Badge>
            ))}
          </div>
          
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            More Filters
          </Button>
        </div>

        {/* Create Group CTA */}
        <div className="gradient-card rounded-xl p-6 mb-8 shadow-soft">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Can't find the perfect group?
              </h3>
              <p className="text-muted-foreground">
                Create your own study group and invite others to join you
              </p>
            </div>
            <Button variant="hero" size="lg" asChild>
              <Link to="/create" className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Create Group
              </Link>
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            {filteredGroups.length} group{filteredGroups.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Study Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <StudyGroupCard
              key={group.id}
              group={group}
              onJoin={handleJoinGroup}
            />
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No groups found
            </h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search terms or create a new group
            </p>
            <Button variant="hero" asChild>
              <Link to="/create">Create Your Group</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Groups;