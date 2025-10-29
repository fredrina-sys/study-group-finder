import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Send, ArrowLeft, Users as UsersIcon } from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
}

// Dummy group data
const groupData: any = {
  '1': {
    id: '1',
    name: 'Advanced JavaScript Study Circle',
    members: [
      { id: 'c1', name: 'Sarah Chen' },
      { id: 'm1', name: 'John Doe' },
      { id: 'm2', name: 'Jane Smith' },
      { id: 'm3', name: 'Mike Johnson' },
    ]
  },
  '2': {
    id: '2',
    name: 'Calculus II Problem Solving',
    members: [
      { id: 'c2', name: 'Prof. Anderson' },
      { id: 'm4', name: 'Alice Brown' },
      { id: 'm5', name: 'Bob Wilson' },
    ]
  }
};

// Initial dummy messages
const initialMessages: { [key: string]: Message[] } = {
  '1': [
    {
      id: '1',
      senderId: 'c1',
      senderName: 'Sarah Chen',
      content: 'Hey everyone! Welcome to our JavaScript study group! 👋',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: '2',
      senderId: 'm1',
      senderName: 'John Doe',
      content: 'Thanks for creating this group! Looking forward to learning together.',
      timestamp: new Date(Date.now() - 3000000)
    },
    {
      id: '3',
      senderId: 'm2',
      senderName: 'Jane Smith',
      content: 'Can we start with async/await? I find that confusing.',
      timestamp: new Date(Date.now() - 2400000)
    }
  ],
  '2': [
    {
      id: '1',
      senderId: 'c2',
      senderName: 'Prof. Anderson',
      content: 'Hello class! Feel free to ask questions here anytime.',
      timestamp: new Date(Date.now() - 7200000)
    }
  ]
};

const Chat = () => {
  const { groupId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [group, setGroup] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Load group data
    const loadedGroup = groupData[groupId as string];
    if (loadedGroup) {
      setGroup(loadedGroup);
      // Load messages for this group
      setMessages(initialMessages[groupId as string] || []);
    } else {
      toast.error('Group not found');
      navigate('/groups');
    }
  }, [groupId, user, navigate]);

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !user) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: user._id,
      senderName: user.name,
      content: newMessage.trim(),
      timestamp: new Date()
    };

    setMessages([...messages, message]);
    setNewMessage('');
    
    // TODO: Send via Socket.io
    // socketService.sendGroupMessage(user._id, groupId, newMessage);
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    
    return date.toLocaleDateString();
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

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" onClick={() => navigate(`/group/${groupId}`)} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Group
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="shadow-soft border-0 gradient-card h-[calc(100vh-250px)] flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b border-border/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{group.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {group.members.length} members
                    </p>
                  </div>
                  <Badge variant="secondary">
                    <UsersIcon className="w-3 h-3 mr-1" />
                    {group.members.length} online
                  </Badge>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => {
                  const isCurrentUser = message.senderId === user._id;
                  
                  return (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className={`text-xs ${
                          isCurrentUser 
                            ? 'bg-gradient-to-br from-blue-500 to-purple-500' 
                            : 'bg-gradient-to-br from-teal-500 to-green-500'
                        } text-white`}>
                          {message.senderName.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} max-w-[70%]`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-foreground">
                            {isCurrentUser ? 'You' : message.senderName}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTime(message.timestamp)}
                          </span>
                        </div>
                        
                        <div className={`rounded-lg px-4 py-2 ${
                          isCurrentUser
                            ? 'bg-blue-600 text-white'
                            : 'bg-muted text-foreground'
                        }`}>
                          <p className="text-sm break-words">{message.content}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Message Input */}
              <div className="border-t border-border/50 p-4">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={!newMessage.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </Card>
          </div>

          {/* Members Sidebar */}
          <div className="lg:col-span-1">
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle className="text-lg">Members</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {group.members.map((member: any) => (
                  <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-teal-500 text-white text-xs">
                        {member.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {member.id === user._id ? 'You' : member.name}
                      </p>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-xs text-muted-foreground">Online</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Chat Info */}
            <Card className="shadow-soft border-0 gradient-card mt-4">
              <CardHeader>
                <CardTitle className="text-lg">Chat Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground mb-1">Messages</p>
                  <p>{messages.length} total messages</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Created</p>
                  <p>Today</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Status</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Active
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
