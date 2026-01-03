import React from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import NotificationBell from '@/components/NotificationBell';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

import { 
  Settings,
  LogOut,
  BookOpen,
  User,
  Mail,
  Award,
  Book,
  RefreshCw,
  ChevronRight
} from 'lucide-react';

// This is a self-contained Header component for this page.
// The FIX is moving the 'useNavigate' hook inside here.
const ProfileHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate(); // <-- THIS IS THE FIX. Hook is now in the correct component.

  return (
    <header className="glass-effect border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/student')}>
              <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold gradient-text">VidGyan</span>
                <p className="text-sm text-gray-400">Student Portal</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <NotificationBell />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                      {user?.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuItem onClick={() => navigate('/student')}>
                  <BookOpen className="mr-2 h-4 w-4" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

const ProfilePage = () => {
  const { user, logout, updateUser } = useAuth();
  
  const userDetails = [
    { label: "Full Name", value: user?.name, icon: User },
    { label: "Email Address", value: user?.email, icon: Mail },
    { label: "Role", value: user?.role, icon: Award },
    { label: "Enrollment No.", value: user?.enrollmentNumber || "N/A", icon: Book },
    { label: "Branch", value: user?.branch?.toUpperCase() || "N/A", icon: ChevronRight },
    { label: "Semester", value: user?.semester ? `${user.semester}th` : "N/A", icon: ChevronRight },
  ];

  const randomizeAvatar = () => {
    const newSeed = Math.random().toString(36).substring(7);
    const newAvatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${newSeed}`;
    updateUser({ avatar: newAvatarUrl });
  };

  return (
    <>
      <Helmet>
        <title>My Profile - VidGyan</title>
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-900">
        <ProfileHeader /> {/* Using the fixed Header component */}
        <main className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="max-w-3xl mx-auto glass-effect border-white/20 text-white">
              <CardHeader className="text-center space-y-4 p-8">
                <Avatar className="w-32 h-32 mx-auto border-4 border-cyan-500 shadow-lg">
                  <AvatarImage src={user?.avatar} alt={user?.name} />
                  <AvatarFallback className="text-5xl bg-slate-700">
                    {user?.name?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  onClick={randomizeAvatar} 
                  className="bg-white/10 hover:bg-white/20 text-white"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Randomize Avatar
                </Button>
                <p className="text-sm text-gray-400">You can only randomize your icon, not upload a photo.</p>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {userDetails.map((item) => (
                    <div key={item.label} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center gap-4">
                        <item.icon className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-300">{item.label}</span>
                      </div>
                      <span className="font-semibold text-white capitalize">{item.value}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  onClick={logout}
                  variant="destructive" 
                  className="w-full mt-8"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    </>
  );
};

export default ProfilePage;