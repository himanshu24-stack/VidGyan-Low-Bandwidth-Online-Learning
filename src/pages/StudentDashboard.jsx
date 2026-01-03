import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom'; // <-- RE-ADDING NAVIGATE
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/use-toast';
import NotificationBell from '@/components/NotificationBell'; // <-- RE-ENABLING NOTIFICATION BELL

// Import tab content
import StudentAssignments from '@/components/dashboard/student/StudentAssignments';
import StudentStudyMaterials from '@/components/dashboard/student/StudentStudyMaterials';
import StudentAnnouncements from '@/components/dashboard/student/StudentAnnouncements';
import StudentLectures from '@/components/dashboard/student/StudentLectures';
import GeminiChatWidget from '@/components/ui/GeminiChatWidget';

import { 
  Settings,
  LogOut,
  Menu,
  Plus,
  BookOpen,
  Bot,
  User // Icon for new profile link
} from 'lucide-react';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate(); // <-- RE-ENABLING NAVIGATE
  const [activeTab, setActiveTab] = useState('studyMaterials');
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Data arrays for components
  const enrolledClasses = [
    { id: 1, name: 'Advanced Mathematics', teacher: 'Dr. Sharma' },
    { id: 2, name: 'Physics Fundamentals', teacher: 'Prof. Kumar' },
    { id: 3, name: 'English Literature', teacher: 'Ms. Priya' }
  ];
  const assignments = [
    { title: 'Calculus Problem Set', class: 'Advanced Mathematics', dueDate: '2024-01-18', status: 'pending', priority: 'high' },
    { title: 'Essay on Shakespeare', class: 'English Literature', dueDate: '2024-01-20', status: 'submitted', priority: 'medium' },
  ];
  const recentLectures = [
    { title: 'Differential Equations', class: 'Advanced Mathematics', duration: '45 min', date: '2024-01-12', watched: true, imageUrl: '...' },
    { title: 'Hamlet Analysis', class: 'English Literature', duration: '38 min', date: '2024-01-11', watched: false, imageUrl: '...' },
  ];

  const handleFeatureClick = (feature) => {
    toast({
      title: "Feature Coming Soon",
      description: `The "${feature}" feature is not yet implemented.`
    });
  };

  const handleJoinClass = () => {
    toast({
      title: "Joining Class...",
      description: "This feature will be implemented soon."
    });
  };

  return (
    <>
      <Helmet>
        <title>Student Dashboard - VidGyan</title>
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-900">
        <header className="glass-effect border-b border-white/10 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              
              <div className="flex items-center gap-4">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-white">
                      <Menu className="w-6 h-6" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="glass-effect border-r border-white/20 text-white">
                    <SheetHeader>
                      <SheetTitle className="text-2xl font-bold text-white">My Classes</SheetTitle>
                    </SheetHeader>
                    <div className="py-4 space-y-4">
                      <div className="flex gap-2">
                        <Input placeholder="Enter Join Code" className="bg-white/10 border-white/20 text-white placeholder:text-gray-400" />
                        <Button onClick={handleJoinClass}>
                          <Plus className="w-4 h-4 mr-2" /> Join
                        </Button>
                      </div>
                      <Separator className="bg-white/20" />
                      <div className="space-y-2">
                        {enrolledClasses.map((cls) => (
                          <Button 
                            key={cls.id} 
                            variant="ghost" 
                            className="w-full justify-start text-left h-auto"
                            // --- SIDEBAR LINKS NOW WORK ---
                            onClick={() => navigate(`/student/class/${cls.id}`)}
                          >
                            <div>
                              <p className="font-semibold">{cls.name}</p>
                              <p className="text-sm text-gray-400">{cls.teacher}</p>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
                
                <div className="flex items-center gap-4">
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
                {/* --- NOTIFICATION BELL IS BACK AND WORKING --- */}
                <NotificationBell />

                {/* --- DROPDOWN MENU UPDATED --- */}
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
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                      <User className="mr-2 h-4 w-4" />
                      My Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleFeatureClick('Settings')}>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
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

        {/* Main Content (4 Tabs) */}
        <main className="container mx-auto px-4 py-8">
          <motion.div /* Welcome header */>
            <h1 className="text-4xl font-bold text-white">
              Welcome back, <span className="gradient-text">{user?.name}</span>
            </h1>
            <p className="text-xl text-gray-300">
              Let's continue your learning journey.
            </p>
          </motion.div>

          <motion.div className="mt-8" /* Tabs container */>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-white/10 border border-white/20">
                <TabsTrigger value="assignments">Assignments (2)</TabsTrigger>
                <TabsTrigger value="announcements">Announcements (1)</TabsTrigger>
                <TabsTrigger value="lectures">Lectures (2)</TabsTrigger>
                <TabsTrigger value="studyMaterials">Study Materials (2)</TabsTrigger>
              </TabsList>
              
              <TabsContent value="assignments">
                <StudentAssignments assignments={assignments} handleFeatureClick={handleFeatureClick} />
              </TabsContent>
              <TabsContent value="announcements">
                <StudentAnnouncements />
              </TabsContent>
              <TabsContent value="lectures">
                <StudentLectures recentLectures={recentLectures} handleFeatureClick={handleFeatureClick} />
              </TabsContent>
              <TabsContent value="studyMaterials">
                <StudentStudyMaterials />
              </TabsContent>
            </Tabs>
          </motion.div>
        </main>

        {/* AI Chat Components */}
        <AnimatePresence>
          {!isChatOpen && (
            <motion.div /* FAB button */
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="fixed bottom-8 right-8 z-50"
            >
              <Button size="lg" className="rounded-full h-16 w-16" onClick={() => setIsChatOpen(true)}>
                <Bot className="w-8 h-8" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {isChatOpen && (
            <GeminiChatWidget onClose={() => setIsChatOpen(false)} />
          )}
        </AnimatePresence>
        
      </div>
    </>
  );
};

export default StudentDashboard;