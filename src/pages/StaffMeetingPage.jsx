
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/components/ui/use-toast';
import { 
  Users, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Share2, 
  MessageSquare, 
  Settings,
  PhoneOff,
  Calendar,
  FileText,
  Clock,
  Send,
  Shield,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';

const StaffMeetingPage = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [chatMessage, setChatMessage] = useState('');
  const [activeTab, setActiveTab] = useState('meeting');

  const staffMembers = [
    { id: 1, name: 'Dr. Sharma', role: 'Principal', department: 'Administration', isOnline: true },
    { id: 2, name: 'Prof. Kumar', role: 'Head of Mathematics', department: 'Mathematics', isOnline: true },
    { id: 3, name: 'Ms. Priya Singh', role: 'English Teacher', department: 'Languages', isOnline: true },
    { id: 4, name: 'Dr. Rajesh', role: 'Physics Teacher', department: 'Science', isOnline: false },
    { id: 5, name: 'Mrs. Anita', role: 'Chemistry Teacher', department: 'Science', isOnline: true }
  ];

  const meetingAgenda = [
    { id: 1, topic: 'Quarterly Performance Review', duration: '15 min', status: 'completed' },
    { id: 2, topic: 'New Curriculum Implementation', duration: '20 min', status: 'current' },
    { id: 3, topic: 'Student Assessment Strategies', duration: '15 min', status: 'pending' },
    { id: 4, topic: 'Technology Integration Plans', duration: '10 min', status: 'pending' }
  ];

  const chatMessages = [
    { id: 1, user: 'Dr. Sharma', message: 'Welcome everyone to our monthly staff meeting', time: '2:00 PM', role: 'admin' },
    { id: 2, user: 'Prof. Kumar', message: 'Thank you for organizing this meeting', time: '2:01 PM', role: 'teacher' },
    { id: 3, user: 'Ms. Priya', message: 'I have some updates on the English curriculum', time: '2:02 PM', role: 'teacher' }
  ];

  const handleFeatureClick = (feature) => {
    toast({
      title: "Feature Coming Soon",
      description: t('featureNotImplemented')
    });
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      toast({
        title: "Message Sent",
        description: "Your message has been sent to the staff chat"
      });
      setChatMessage('');
    }
  };

  return (
    <>
      <Helmet>
        <title>Staff Meeting - EduConnect</title>
        <meta name="description" content="Private staff meeting area for faculty and administration with secure video conferencing and collaboration tools." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
        {/* Header */}
        <header className="glass-effect border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gradient-to-r from-gray-600 to-slate-700 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                  <Lock className="w-5 h-5 text-yellow-400" />
                  Private Staff Meeting
                </h1>
                <p className="text-sm text-gray-400">Secure faculty collaboration space</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                SECURE
              </span>
              <span className="text-gray-300 text-sm">2:15 PM</span>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => handleFeatureClick('leaveMeeting')}
              >
                <PhoneOff className="w-4 h-4 mr-2" />
                Leave
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-white/10 border border-white/20">
              <TabsTrigger value="meeting" className="data-[state=active]:bg-gray-600 data-[state=active]:text-white">
                Video Meeting
              </TabsTrigger>
              <TabsTrigger value="agenda" className="data-[state=active]:bg-gray-600 data-[state=active]:text-white">
                Meeting Agenda
              </TabsTrigger>
              <TabsTrigger value="staff" className="data-[state=active]:bg-gray-600 data-[state=active]:text-white">
                Staff Directory
              </TabsTrigger>
            </TabsList>

            <TabsContent value="meeting" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Video Area */}
                <div className="lg:col-span-2 space-y-4">
                  <Card className="glass-effect border-white/20">
                    <CardContent className="p-0 h-96 relative">
                      <div className="w-full h-full bg-gradient-to-br from-gray-800/50 to-slate-900/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                        <img  
                          className="absolute inset-0 w-full h-full object-cover opacity-20" 
                          alt="Professional meeting room with staff members"
                         src="https://images.unsplash.com/photo-1643025267097-377a54606081" />
                        
                        <div className="relative z-10 text-center">
                          <Avatar className="w-20 h-20 mx-auto mb-4 border-4 border-white/20">
                            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=principal" />
                            <AvatarFallback className="bg-gradient-to-r from-gray-600 to-slate-700 text-white text-xl">
                              DS
                            </AvatarFallback>
                          </Avatar>
                          <h3 className="text-xl font-bold text-white mb-2">Dr. Sharma - Principal</h3>
                          <p className="text-gray-300">Presenting: Quarterly Review</p>
                        </div>
                        
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between">
                            <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm border border-purple-500/30">
                              Presenting
                            </span>
                            <div className="flex items-center gap-2">
                              <Eye className="w-4 h-4 text-green-400" />
                              <span className="text-green-400 text-sm">5 viewing</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Participant Grid */}
                  <Card className="glass-effect border-white/20">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-white text-lg flex items-center gap-2">
                        <Users className="w-5 h-5" />
                        Staff Members ({staffMembers.filter(s => s.isOnline).length} online)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-4 gap-3">
                        {staffMembers.filter(member => member.isOnline).map((member) => (
                          <div key={member.id} className="relative">
                            <div className="aspect-video bg-gradient-to-br from-slate-700 to-gray-800 rounded-lg flex items-center justify-center relative overflow-hidden">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} />
                                <AvatarFallback className="bg-gradient-to-r from-gray-600 to-slate-700 text-white text-xs">
                                  {member.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              
                              <div className="absolute top-1 left-1 px-2 py-0.5 bg-blue-500/80 rounded text-xs text-white">
                                {member.role === 'Principal' ? 'Admin' : 'Faculty'}
                              </div>
                            </div>
                            <p className="text-xs text-gray-300 mt-1 truncate">{member.name}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Control Bar */}
                  <div className="flex items-center justify-center gap-4 p-4 glass-effect rounded-lg border border-white/20">
                    <Button
                      variant={isVideoOn ? "default" : "destructive"}
                      size="lg"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className="rounded-full w-12 h-12 p-0"
                    >
                      {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                    </Button>
                    
                    <Button
                      variant={isAudioOn ? "default" : "destructive"}
                      size="lg"
                      onClick={() => setIsAudioOn(!isAudioOn)}
                      className="rounded-full w-12 h-12 p-0"
                    >
                      {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => handleFeatureClick('screenShare')}
                      className="rounded-full w-12 h-12 p-0"
                    >
                      <Share2 className="w-5 h-5" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => handleFeatureClick('settings')}
                      className="rounded-full w-12 h-12 p-0"
                    >
                      <Settings className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {/* Chat Sidebar */}
                <div className="space-y-4">
                  <Card className="glass-effect border-white/20">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-white text-lg flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" />
                        Staff Chat
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3 h-64 overflow-y-auto scrollbar-hide mb-4">
                        {chatMessages.map((message) => (
                          <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-3 rounded-lg ${
                              message.role === 'admin' 
                                ? 'bg-purple-500/20 border border-purple-500/30' 
                                : 'bg-blue-500/20 border border-blue-500/30'
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-sm font-semibold ${
                                message.role === 'admin' ? 'text-purple-400' : 'text-blue-400'
                              }`}>
                                {message.user}
                              </span>
                              <span className="text-xs text-gray-400 ml-auto">{message.time}</span>
                            </div>
                            <p className="text-white text-sm">{message.message}</p>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="flex gap-2">
                        <Input
                          placeholder="Type a message..."
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                        />
                        <Button onClick={handleSendMessage} size="sm">
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="agenda" className="space-y-6">
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Meeting Agenda - Monthly Staff Review
                  </CardTitle>
                  <p className="text-gray-300">January 15, 2024 • 2:00 PM - 3:00 PM</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {meetingAgenda.map((item) => (
                    <div key={item.id} className={`p-4 rounded-lg border ${
                      item.status === 'completed' 
                        ? 'bg-green-500/10 border-green-500/30' 
                        : item.status === 'current'
                        ? 'bg-blue-500/10 border-blue-500/30'
                        : 'bg-gray-500/10 border-gray-500/30'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-semibold">{item.topic}</h3>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-gray-400 text-sm flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {item.duration}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              item.status === 'completed' 
                                ? 'bg-green-500/20 text-green-400' 
                                : item.status === 'current'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-gray-500/20 text-gray-400'
                            }`}>
                              {item.status}
                            </span>
                          </div>
                        </div>
                        {item.status === 'current' && (
                          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="staff" className="space-y-6">
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Staff Directory
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {staffMembers.map((member) => (
                      <div key={member.id} className={`p-4 rounded-lg border ${
                        member.isOnline 
                          ? 'bg-green-500/10 border-green-500/30' 
                          : 'bg-gray-500/10 border-gray-500/30'
                      }`}>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} />
                            <AvatarFallback className="bg-gradient-to-r from-gray-600 to-slate-700 text-white">
                              {member.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="text-white font-semibold">{member.name}</h3>
                            <p className="text-gray-300 text-sm">{member.role}</p>
                            <p className="text-gray-400 text-xs">{member.department}</p>
                          </div>
                          <div className={`w-3 h-3 rounded-full ${
                            member.isOnline ? 'bg-green-500' : 'bg-gray-500'
                          }`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default StaffMeetingPage;
