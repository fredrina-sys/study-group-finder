import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Users, Calendar, MapPin, Clock, Star, ArrowLeft, UserMinus, MessageCircle } from 'lucide-react';

// Dummy group data (in production, fetch from API)
const groupData: any = {
  '1': {
    id: '1',
    name: 'Advanced JavaScript Study Circle',
    subject: 'Computer Science',
    description: 'Weekly sessions focusing on ES6+, async programming, and modern frameworks. Perfect for students preparing for technical interviews.',
    creator: { id: 'c1', name: 'Sarah Chen', email: 'sarah@example.com' },
    members: [
      { id: 'c1', name: 'Sarah Chen', email: 'sarah@example.com', role: 'Creator' },
      { id: 'm1', name: 'John Doe', email: 'john@example.com', role: 'Member' },
      { id: 'm2', name: 'Jane Smith', email: 'jane@example.com', role: 'Member' },
      { id: 'm3', name: 'Mike Johnson', email: 'mike@example.com', role: 'Member' },
    ],
    schedule: 'Tuesdays & Thursdays, 6-8 PM',
    location: 'Library Room 204',
    maxMembers: 12,
    rating: 4.8,
    tags: ['JavaScript', 'React', 'Node.js', 'Interview Prep']
  },
  '2': {
    id: '2',
    name: 'Calculus II Problem Solving',
    subject: 'Mathematics',
    description: 'Collaborative problem-solving sessions for Calc II. We work through challenging integrals and series together.',
    creator: { id: 'c2', name: 'Prof. Anderson', email: 'anderson@example.com' },
    members: [
      { id: 'c2', name: 'Prof. Anderson', email: 'anderson@example.com', role: 'Creator' },
      { id: 'm4', name: 'Alice Brown', email: 'alice@example.com', role: 'Member' },
      { id: 'm5', name: 'Bob Wilson', email: 'bob@example.com', role: 'Member' },
    ],
    schedule: 'Mondays & Wednesdays, 4-6 PM',
    location: 'Math Building Room 301',
    maxMembers: 8,
    rating: 4.9,
    tags: ['Calculus', 'Integration', 'Series', 'Problem Solving']
  }
};

const GroupDetails = () => {
  const { groupId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [group, setGroup] = useState<any>(null);
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Load group data (in production, fetch from API)
    const loadedGroup = groupData[groupId as string];
    if (loadedGroup) {
      setGroup(loadedGroup);
      // Check if current user is a member
      const memberCheck = loadedGroup.members.some((m: any) => m.id === user._id);
      setIsMember(memberCheck);
    } else {
      toast.error('Group not found');
      navigate('/groups');
    }
  }, [groupId, user, navigate]);

  const handleJoinGroup = () => {
    if (!user) {
      toast.error('Please login to join groups');
      navigate('/login');
      return;
    }

    // Add current user to members
    const newMember = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: 'Member'
    };

    setGroup({
      ...group,
      members: [...group.members, newMember]
    });
    setIsMember(true);
    toast.success('Successfully joined the group!');
    
    // TODO: API call
    // api.joinGroup(groupId, user._id);
  };

  const handleLeaveGroup = () => {
    if (!user) return;

    // Remove current user from members
    const updatedMembers = group.members.filter((m: any) => m.id !== user._id);
    setGroup({
      ...group,
      members: updatedMembers
    });
    setIsMember(false);
    toast.success('You have left the group');
    
    // TODO: API call
    // api.leaveGroup(groupId, user._id);
  };

  if (!group) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  const isCreator = user && group.creator.id === user._id;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate('/groups')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Groups
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Group Header */}
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-3xl mb-3">{group.name}</CardTitle>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <Badge className="gradient-primary text-white">{group.subject}</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-semibold">{group.rating}</span>
                      </div>
                      <Badge variant="outline">
                        {group.members.length}/{group.maxMembers} members
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.tags.map((tag: string) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">About This Group</h3>
                  <p className="text-muted-foreground">{group.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium">Schedule</p>
                      <p className="text-sm text-muted-foreground">{group.schedule}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <MapPin className="w-5 h-5 text-red-600" />
                    <div>
                      <p className="text-sm font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">{group.location}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  {!isMember && (
                    <Button 
                      onClick={handleJoinGroup} 
                      size="lg" 
                      className="flex-1"
                      disabled={group.members.length >= group.maxMembers}
                    >
                      <Users className="w-4 h-4 mr-2" />
                      {group.members.length >= group.maxMembers ? 'Group Full' : 'Join Group'}
                    </Button>
                  )}
                  
                  {isMember && !isCreator && (
                    <Button 
                      onClick={handleLeaveGroup} 
                      variant="destructive" 
                      size="lg"
                      className="flex-1"
                    >
                      <UserMinus className="w-4 h-4 mr-2" />
                      Leave Group
                    </Button>
                  )}

                  {isMember && (
                    <Button 
                      variant="outline" 
                      size="lg"
                      onClick={() => navigate(`/chat/${groupId}`)}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Group Chat
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Sessions */}
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-4 rounded-lg border border-border/50 glass">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold">Next Meeting</h4>
                        <p className="text-sm text-muted-foreground">Tuesday, 6:00 PM - 8:00 PM</p>
                      </div>
                      <Badge>Tomorrow</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Topic: Advanced React Hooks</p>
                  </div>
                  
                  <div className="p-4 rounded-lg border border-border/50 glass">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold">Study Session</h4>
                        <p className="text-sm text-muted-foreground">Thursday, 6:00 PM - 8:00 PM</p>
                      </div>
                      <Badge variant="outline">This Week</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Topic: Async/Await Patterns</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Members */}
          <div className="space-y-6">
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Members ({group.members.length})
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {group.members.map((member: any) => (
                    <div key={member.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <Avatar>
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-teal-500 text-white">
                          {member.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{member.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{member.email}</p>
                      </div>
                      {member.role === 'Creator' && (
                        <Badge variant="default" className="gradient-primary text-white">
                          Creator
                        </Badge>
                      )}
                      {member.id === user?._id && member.role !== 'Creator' && (
                        <Badge variant="secondary">You</Badge>
                      )}
                    </div>
                  ))}
                </div>

                {group.members.length < group.maxMembers && (
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-sm text-muted-foreground text-center">
                      {group.maxMembers - group.members.length} spots remaining
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Group Info */}
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle>Group Creator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                      {group.creator.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{group.creator.name}</p>
                    <p className="text-sm text-muted-foreground">{group.creator.email}</p>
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

export default GroupDetails;
