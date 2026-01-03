import React from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import NotificationBell from '@/components/NotificationBell'; // <-- REMOVED CRASHING COMPONENT
import { useTheme } from '@/contexts/ThemeProvider';

import { 
  LogOut,
  BookOpen,
  User,
  Palette,
  Sun,
  Moon,
  Laptop,
  Settings // Added for placeholder icon
} from 'lucide-react';

// A minimal header for consistency
const SettingsHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="glass-effect border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/student')}>
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold gradient-text">VidGyan</span>
              <p className="text-sm text-gray-400">Student Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* --- REPLACED NotificationBell with a safe placeholder --- */}
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <Settings className="w-5 h-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuItem onClick={() => navigate('/student')}>
                  <BookOpen className="mr-2 h-4 w-4" />
                  Dashboard
                </DropdownMenuItem>
                 <DropdownMenuItem onClick={() => navigate('/profile')}>
                  <User className="mr-2 h-4 w-4" />
                  My Profile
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


const SettingsPage = () => {
  const { setTheme } = useTheme();

  return (
    <>
      <Helmet>
        <title>Settings - VidGyan</title>
      </Helmet>
      {/* Updated to use theme provider classes */}
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <SettingsHeader />
        <main className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold text-foreground mb-8">Settings</h1>
            {/* Updated card to use theme colors */}
            <Card className="max-w-3xl mx-auto bg-card text-card-foreground border">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Palette className="w-6 h-6 text-primary" />
                  <CardTitle>Appearance</CardTitle>
                </div>
                <CardDescription>
                  Customize the look and feel of your dashboard.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <label className="font-medium">Theme</label>
                  <div className="grid grid-cols-3 gap-4 p-2 rounded-lg bg-muted border">
                    <Button variant="outline" onClick={() => setTheme("light")}>
                      <Sun className="w-4 h-4 mr-2" /> Light
                    </Button>
                    <Button variant="outline" onClick={() => setTheme("dark")}>
                      <Moon className="w-4 h-4 mr-2" /> Dark
                    </Button>
                    <Button variant="outline" onClick={() => setTheme("system")}>
                      <Laptop className="w-4 h-4 mr-2" /> System
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    </>
  );
};

export default SettingsPage;