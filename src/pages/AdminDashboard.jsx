
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { toast } from '@/components/ui/use-toast';
import NotificationBell from '@/components/NotificationBell';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  BarChart3, 
  Settings, 
  LogOut, 
  Plus,
  TrendingUp,
  Calendar,
  Globe,
  UserPlus,
  School,
  Award,
  Clock
} from 'lucide-react';

const AdminDashboard = () => {
  const { t, toggleLanguage, language } = useLanguage();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: t('totalStudents'),
      value: '1,247',
      change: '+12%',
      icon: Users,
      color: 'text-blue-500'
    },
    {
      title: t('totalTeachers'),
      value: '89',
      change: '+5%',
      icon: GraduationCap,
      color: 'text-green-500'
    },
    {
      title: t('totalClasses'),
      value: '156',
      change: '+8%',
      icon: BookOpen,
      color: 'text-purple-500'
    },
    {
      title: t('activeClasses'),
      value: '23',
      change: '+15%',
      icon: Clock,
      color: 'text-orange-500'
    }
  ];

  const recentActivities = [
    { user: 'Dr. Sharma', action: 'Created new class "Advanced Mathematics"', time: '2 hours ago' },
    { user: 'Priya Singh', action: 'Submitted assignment for Physics', time: '3 hours ago' },
    { user: 'Prof. Kumar', action: 'Started live session for Chemistry', time: '4 hours ago' },
    { user: 'Rahul Verma', action: 'Joined class "English Literature"', time: '5 hours ago' }
  ];

  const handleFeatureClick = (feature) => {
    toast({
      title: "Feature Coming Soon",
      description: t('featureNotImplemented')
    });
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - EduConnect</title>
        <meta name="description" content="Comprehensive admin dashboard for managing students, teachers, classes, and performance analytics." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <header className="glass-effect border-b border-white/10 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                  <School className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold gradient-text">EduConnect</span>
                  <p className="text-sm text-gray-400">Admin Panel</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleLanguage}
                  className="text-gray-300 hover:text-white"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language === 'en' ? 'हिं' : 'EN'}
                </Button>

                <NotificationBell />

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user?.avatar} alt={user?.name} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                          {user?.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuItem onClick={() => handleFeatureClick('profile')}>
                      <Settings className="mr-2 h-4 w-4" />
                      {t('settings')}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      {t('logout')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-4"
            >
              <h1 className="text-4xl font-bold text-white">
                Welcome back, <span className="gradient-text">{user?.name}</span>
              </h1>
              <p className="text-xl text-gray-300">
                Manage your educational institution with powerful admin tools
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <Card key={index} className="glass-effect border-white/20 hover:border-white/30 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                        <p className={`text-sm ${stat.color} flex items-center gap-1 mt-1`}>
                          <TrendingUp className="w-3 h-3" />
                          {stat.change}
                        </p>
                      </div>
                      <div className={`p-3 rounded-lg bg-white/10 ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-4 bg-white/10 border border-white/20">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="users" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                    Users
                  </TabsTrigger>
                  <TabsTrigger value="classes" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                    Classes
                  </TabsTrigger>
                  <TabsTrigger value="reports" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
                    Reports
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div className="grid lg:grid-cols-2 gap-6">
                    <Card className="glass-effect border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                          <Calendar className="w-5 h-5" />
                          Recent Activities
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {recentActivities.map((activity, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs">
                                {activity.user.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="text-sm text-white">{activity.action}</p>
                              <p className="text-xs text-gray-400">{activity.time}</p>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="glass-effect border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white">Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button 
                          className="w-full justify-start bg-blue-500/20 hover:bg-blue-500/30 text-white border border-blue-500/30"
                          onClick={() => handleFeatureClick('addUser')}
                        >
                          <UserPlus className="w-4 h-4 mr-2" />
                          Add New User
                        </Button>
                        <Button 
                          className="w-full justify-start bg-green-500/20 hover:bg-green-500/30 text-white border border-green-500/30"
                          onClick={() => handleFeatureClick('createClass')}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Create Class
                        </Button>
                        <Button 
                          className="w-full justify-start bg-purple-500/20 hover:bg-purple-500/30 text-white border border-purple-500/30"
                          onClick={() => handleFeatureClick('viewReports')}
                        >
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Reports
                        </Button>
                        <Button 
                          className="w-full justify-start bg-orange-500/20 hover:bg-orange-500/30 text-white border border-orange-500/30"
                          onClick={() => handleFeatureClick('staffMeeting')}
                        >
                          <Users className="w-4 h-4 mr-2" />
                          Staff Meeting
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="users" className="space-y-6">
                  <Card className="glass-effect border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">User Management</CardTitle>
                      <CardDescription className="text-gray-300">
                        Manage students, teachers, and staff members
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-300 mb-4">User management interface</p>
                        <Button onClick={() => handleFeatureClick('userManagement')}>
                          Open User Management
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="classes" className="space-y-6">
                  <Card className="glass-effect border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Class Management</CardTitle>
                      <CardDescription className="text-gray-300">
                        Oversee all classes and their activities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12">
                        <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-300 mb-4">Class management interface</p>
                        <Button onClick={() => handleFeatureClick('classManagement')}>
                          Open Class Management
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reports" className="space-y-6">
                  <Card className="glass-effect border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Performance Reports</CardTitle>
                      <CardDescription className="text-gray-300">
                        Comprehensive analytics and performance insights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12">
                        <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-300 mb-4">Analytics dashboard</p>
                        <Button onClick={() => handleFeatureClick('analytics')}>
                          View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;
