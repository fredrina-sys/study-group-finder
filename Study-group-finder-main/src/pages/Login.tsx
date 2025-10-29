import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/services/api';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignup) {
        // Sign up - create new user
        console.log('Attempting signup with:', { email, name });
        const response = await api.createDemoUser({ email, name, password });
        console.log('Signup response:', response);
        
        if (response.error) {
          toast.error(response.error);
        } else if (response.user) {
          setUser(response.user);
          toast.success('Account created! Please select your role.');
          navigate('/role-selection');
        } else {
          toast.error('Failed to create account. Please try again.');
        }
      } else {
        // Login - authenticate user
        console.log('Attempting login with:', { email });
        const response = await api.loginUser({ email, password });
        console.log('Login response:', response);
        
        if (response.error) {
          toast.error(response.error);
        } else if (response.user) {
          setUser(response.user);
          toast.success('Welcome back!');
          navigate('/dashboard');
        } else {
          toast.error('Login failed. Please check your credentials.');
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      toast.error(`Error: ${error.message || 'Cannot connect to server. Please make sure backend is running on port 5000.'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </CardTitle>
          <CardDescription className="text-center">
            {isSignup 
              ? 'Sign up to find your study buddies' 
              : 'Sign in to your account'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Please wait...' : (isSignup ? 'Sign Up' : 'Sign In')}
            </Button>
          </form>

          <div className="mt-4 text-center text-sm">
            {isSignup ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsSignup(false)}
                  className="text-blue-600 hover:underline font-medium"
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsSignup(true)}
                  className="text-blue-600 hover:underline font-medium"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          <div className="mt-6 pt-4 border-t">
            <p className="text-xs text-center text-gray-500">
              🎓 Study Group Finder - Connect, Learn, Grow
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
