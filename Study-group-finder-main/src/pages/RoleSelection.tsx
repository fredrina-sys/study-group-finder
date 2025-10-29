import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/services/api';
import { toast } from 'sonner';
import { BookOpen, GraduationCap, X } from 'lucide-react';

const RoleSelection = () => {
  const [role, setRole] = useState<'learner' | 'teacher' | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [currentInterest, setCurrentInterest] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const popularTopics = [
    'Python', 'JavaScript', 'React', 'Node.js', 'Data Structures',
    'Algorithms', 'Machine Learning', 'Web Development', 'SQL',
    'Java', 'C++', 'Mathematics', 'Physics', 'Chemistry'
  ];

  const addInterest = (interest: string) => {
    if (interest && !interests.includes(interest)) {
      setInterests([...interests, interest]);
      setCurrentInterest('');
    }
  };

  const removeInterest = (interest: string) => {
    setInterests(interests.filter(i => i !== interest));
  };

  const handleSubmit = async () => {
    if (!role) {
      toast.error('Please select a role');
      return;
    }
    if (interests.length === 0) {
      toast.error('Please add at least one interest or expertise');
      return;
    }

    setLoading(true);
    try {
      const updateData = {
        role,
        [role === 'learner' ? 'interests' : 'expertise']: interests
      };

      const response = await api.updateUser(user._id, updateData);
      if (response.error) {
        toast.error(response.error);
      } else {
        setUser(response);
        toast.success('Profile completed!');
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 p-4 flex items-center justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
          <CardDescription>
            Tell us about yourself to get better matches
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Role Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium">I am here to...</label>
            <div className="grid grid-cols-2 gap-4">
              <Card
                className={`cursor-pointer transition-all ${
                  role === 'learner'
                    ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-950'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
                onClick={() => setRole('learner')}
              >
                <CardContent className="pt-6 text-center">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 text-blue-600" />
                  <h3 className="font-semibold text-lg">Learn</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Find study partners and mentors
                  </p>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer transition-all ${
                  role === 'teacher'
                    ? 'ring-2 ring-teal-500 bg-teal-50 dark:bg-teal-950'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
                onClick={() => setRole('teacher')}
              >
                <CardContent className="pt-6 text-center">
                  <GraduationCap className="w-12 h-12 mx-auto mb-3 text-teal-600" />
                  <h3 className="font-semibold text-lg">Teach</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Share knowledge and mentor others
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Interests/Expertise */}
          {role && (
            <div className="space-y-3 animate-in fade-in duration-500">
              <label className="text-sm font-medium">
                {role === 'learner' ? 'What do you want to learn?' : 'What can you teach?'}
              </label>
              
              <div className="flex gap-2">
                <Input
                  placeholder={`Add ${role === 'learner' ? 'interests' : 'expertise'}...`}
                  value={currentInterest}
                  onChange={(e) => setCurrentInterest(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addInterest(currentInterest);
                    }
                  }}
                />
                <Button onClick={() => addInterest(currentInterest)}>Add</Button>
              </div>

              {/* Selected interests */}
              {interests.length > 0 && (
                <div className="flex flex-wrap gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  {interests.map((interest) => (
                    <Badge key={interest} variant="secondary" className="text-sm">
                      {interest}
                      <X
                        className="w-3 h-3 ml-1 cursor-pointer"
                        onClick={() => removeInterest(interest)}
                      />
                    </Badge>
                  ))}
                </div>
              )}

              {/* Popular topics */}
              <div className="space-y-2">
                <p className="text-xs text-gray-500">Popular topics:</p>
                <div className="flex flex-wrap gap-2">
                  {popularTopics.map((topic) => (
                    <Badge
                      key={topic}
                      variant="outline"
                      className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => addInterest(topic)}
                    >
                      + {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          <Button
            onClick={handleSubmit}
            className="w-full"
            disabled={loading || !role || interests.length === 0}
            size="lg"
          >
            {loading ? 'Saving...' : 'Complete Profile'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default RoleSelection;
