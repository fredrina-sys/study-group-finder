import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BookOpen, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import heroImage from "@/assets/hero-study-groups.jpg";

export const HeroSection = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const handleCreateGroup = () => {
    if (user) {
      navigate('/create');
    } else {
      navigate('/login');
    }
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Students studying together in groups"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero opacity-90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Find and Join
              <span className="block gradient-secondary bg-clip-text text-transparent">
                Study Groups
              </span>
              with Ease
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Connect with fellow students, collaborate on projects, and excel in your studies together.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8 py-4 group"
              onClick={handleGetStarted}
            >
              {user ? 'Go to Dashboard' : 'Get Started'}
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="glass" 
              size="lg" 
              className="text-lg px-8 py-4 text-white border-white/30"
              onClick={handleCreateGroup}
            >
              Create a Group
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div 
              className="glass rounded-xl p-6 text-center shadow-soft cursor-pointer hover:scale-105 transition-transform"
              onClick={() => navigate('/groups')}
            >
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Join Groups</h3>
              <p className="text-white/80">Find study groups that match your subjects and schedule</p>
            </div>
            
            <div 
              className="glass rounded-xl p-6 text-center shadow-soft cursor-pointer hover:scale-105 transition-transform"
              onClick={() => navigate('/groups')}
            >
              <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Study Together</h3>
              <p className="text-white/80">Collaborate on assignments and share knowledge</p>
            </div>
            
            <div 
              className="glass rounded-xl p-6 text-center shadow-soft cursor-pointer hover:scale-105 transition-transform"
              onClick={() => navigate('/calendar')}
            >
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Flexible Schedule</h3>
              <p className="text-white/80">Find groups that fit your availability and commitments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};