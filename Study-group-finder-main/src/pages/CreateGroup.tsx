import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Users, BookOpen, MapPin, Clock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const CreateGroup = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [groupName, setGroupName] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [schedule, setSchedule] = useState("");
  const [location, setLocation] = useState("");
  const [maxMembers, setMaxMembers] = useState("10");
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState("");

  const addTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to create groups');
      navigate('/login');
      return;
    }
    
    const groupData = {
      name: groupName,
      subject,
      description,
      schedule,
      location,
      maxMembers: parseInt(maxMembers),
      tags,
      creator: user._id
    };

    console.log("Creating group:", groupData);
    toast.success('Group created successfully!');
    // TODO: API call to create group
    // api.createGroup(groupData).then(() => navigate('/groups'));
    setTimeout(() => navigate('/groups'), 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent mb-4">
            Create Study Group
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start your own study group and connect with fellow students
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft border-0 gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <BookOpen className="w-5 h-5" />
                  Group Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="groupName">Group Name *</Label>
                    <Input
                      id="groupName"
                      placeholder="e.g., Advanced JavaScript Study Circle"
                      value={groupName}
                      onChange={(e) => setGroupName(e.target.value)}
                      required
                      className="shadow-soft"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="e.g., Computer Science, Mathematics"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                      className="shadow-soft"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what your group will focus on, goals, and what members can expect..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                      rows={4}
                      className="shadow-soft resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="schedule" className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Schedule *
                      </Label>
                      <Input
                        id="schedule"
                        placeholder="e.g., Tuesdays & Thursdays, 6-8 PM"
                        value={schedule}
                        onChange={(e) => setSchedule(e.target.value)}
                        required
                        className="shadow-soft"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Location *
                      </Label>
                      <Input
                        id="location"
                        placeholder="e.g., Library Room 204"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                        className="shadow-soft"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxMembers" className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Maximum Members
                    </Label>
                    <Input
                      id="maxMembers"
                      type="number"
                      min="2"
                      max="50"
                      value={maxMembers}
                      onChange={(e) => setMaxMembers(e.target.value)}
                      className="shadow-soft"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Tags</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a tag (e.g., JavaScript, Beginner)"
                        value={currentTag}
                        onChange={(e) => setCurrentTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                        className="shadow-soft"
                      />
                      <Button
                        type="button"
                        onClick={addTag}
                        variant="outline"
                        size="sm"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="gap-1">
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="hover:text-destructive"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    disabled={!groupName || !subject || !description || !schedule || !location}
                  >
                    Create Study Group
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <div className="lg:col-span-1">
            <Card className="shadow-soft border-0 gradient-card sticky top-24">
              <CardHeader>
                <CardTitle className="text-foreground">Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">
                      {groupName || "Your Group Name"}
                    </h3>
                    <Badge variant="secondary" className="gradient-primary text-white mt-2">
                      {subject || "Subject"}
                    </Badge>
                  </div>
                  
                  <p className="text-muted-foreground text-sm">
                    {description || "Your group description will appear here..."}
                  </p>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>0/{maxMembers} members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{schedule || "Schedule TBD"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{location || "Location TBD"}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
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

export default CreateGroup;