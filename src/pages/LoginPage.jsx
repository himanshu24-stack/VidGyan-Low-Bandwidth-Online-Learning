import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { MonitorPlay, BookOpen, Users, Video, Brain, Home } from 'lucide-react';

const LoginPage = () => {
  // --- CHANGE 1: Renamed 'email' to 'credential' ---
  const [credential, setCredential] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    // --- CHANGE 2: Updated validation ---
    if (!credential || !password || !role) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }
    setLoading(true);
    
    setTimeout(() => {
      // --- CHANGE 3: Added logic to handle email or enrollment number ---
      let userEmail;
      
      // Simulate checking if it's an email or enrollment number
      if (credential.includes('@')) {
        userEmail = credential; // It's an email
      } else {
        // It's an enrollment number. For this demo, we'll create a
        // fake email. A real app would look up the email by enrollment number.
        userEmail = `${credential.toLowerCase()}@vidgyan.demo`;
      }
      
      const userData = {
        id: Date.now(),
        email: userEmail, // Use the determined email
        role,
        name: userEmail.split('@')[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userEmail}`
      };
      login(userData);
      
      switch (role) {
        case 'admin': navigate('/admin'); break;
        case 'teacher': navigate('/teacher'); break;
        case 'student': navigate('/student'); break;
        default: navigate('/');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Login - VidGyan Online Classroom</title> 
        <meta name="description" content="Sign in to your VidGyan account to access online classes, assignments, and resources." />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 sm:gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="text-gray-300 hover:text-white uppercase font-bold tracking-wide"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate('/register-student')}
            className="font-bold uppercase tracking-wide"
          >
            Sign Up
          </Button>
        </div>
        
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl floating-animation"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl floating-animation" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl floating-animation" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left Side - Branding */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center justify-center lg:justify-start gap-3"
              >
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                  <MonitorPlay className="w-8 h-8 text-white" />
                </div>
                <span className="text-3xl font-bold gradient-text">VidGyan</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-4xl lg:text-6xl font-bold text-white leading-tight"
              >
                Professional Online
                <span className="gradient-text block">Classroom Platform</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-xl text-gray-300 max-w-lg"
              >
                Empowering schools and coaching institutes with advanced learning management, live classes, and AI-powered features.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="glass-effect p-4 rounded-lg flex items-start gap-3">
                <Video className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold">Live Classes</h4>
                  <p className="text-gray-400 text-sm">Engage in real-time video sessions.</p>
                </div>
              </div>
              <div className="glass-effect p-4 rounded-lg flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold">Digital Notes</h4>
                  <p className="text-gray-400 text-sm">Access and share notes anytime.</p>
                </div>
              </div>
              <div className="glass-effect p-4 rounded-lg flex items-start gap-3">
                <Users className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold">Attendance</h4>
                  <p className="text-gray-400 text-sm">Automated attendance tracking.</p>
                </div>
              </div>
              <div className="glass-effect p-4 rounded-lg flex items-start gap-3">
                <Brain className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold">AI Summary</h4>
                  <p className="text-gray-400 text-sm">Get instant summaries of lectures.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center"
          >
            <Card className="w-full max-w-md glass-effect border-white/20">
              <CardHeader className="text-center space-y-4">
                <CardTitle className="text-2xl font-bold text-white pt-6">
                  Welcome Back
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Sign in to access your dashboard
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      {/* --- CHANGE 4: Updated Input --- */}
                      <Input
                        type="text" // Changed from 'email' to 'text'
                        placeholder="Email or Enrollment Number" // Changed placeholder
                        value={credential} // Changed value
                        onChange={(e) => setCredential(e.target.value)} // Changed handler
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                        required
                      />
                    </div>
                    
                    <div>
                      <Input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                        required
                      />
                    </div>
                    
                    <div>
                      <Select value={role} onValueChange={setRole}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue placeholder="Select your role" /> 
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="teacher">Teacher</SelectItem>
                          <SelectItem value="student">Student</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 pulse-glow uppercase tracking-wide"
                    disabled={loading}
                  >
                    {loading ? "Processing..." : "Login"}
                  </Button>
                </form>
                
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-400">
                    Don't have an account?
                    <Button 
                      variant="link" 
                      className="text-blue-300 uppercase font-bold tracking-wide"
                      onClick={() => navigate('/register-student')}
                    >
                      Sign Up
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;