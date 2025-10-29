import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, MapPin, Star, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface StudyGroupCardProps {
  group: {
    id: string;
    name: string;
    subject: string;
    description: string;
    memberCount: number;
    maxMembers: number;
    schedule: string;
    location: string;
    rating: number;
    tags: string[];
  };
  onJoin: (groupId: string) => void;
}

export const StudyGroupCard = ({ group, onJoin }: StudyGroupCardProps) => {
  const navigate = useNavigate();
  const isNearlyFull = group.memberCount / group.maxMembers > 0.8;
  
  return (
    <Card className="gradient-card shadow-soft hover:shadow-medium transition-smooth border-0 overflow-hidden group hover:scale-105">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              {group.name}
            </CardTitle>
            <Badge variant="secondary" className="gradient-primary text-white font-medium">
              {group.subject}
            </Badge>
          </div>
          <div className="flex items-center space-x-1 text-warning">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">{group.rating}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-muted-foreground leading-relaxed">
          {group.description}
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{group.memberCount}/{group.maxMembers} members</span>
            </div>
            {isNearlyFull && (
              <Badge variant="outline" className="text-warning border-warning">
                Almost Full
              </Badge>
            )}
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{group.schedule}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{group.location}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {group.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex gap-2 mt-4">
          <Button 
            onClick={() => navigate(`/group/${group.id}`)}
            className="flex-1"
            variant="outline"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button 
            onClick={() => onJoin(group.id)}
            className="flex-1"
            variant="default"
            disabled={group.memberCount >= group.maxMembers}
          >
            {group.memberCount >= group.maxMembers ? "Full" : "Join"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
