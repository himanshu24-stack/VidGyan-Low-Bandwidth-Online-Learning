import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge'; // Import Badge
import { toast } from '@/components/ui/use-toast';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Share2, 
  MessageSquare, 
  Users, 
  Settings,
  PhoneOff,
  Monitor,
  Hand,
  Send,
  FileText,
  Download,
  Signal // Added for audio indicator
} from 'lucide-react';

const ClassroomPage = () => {
  const { classId } = useParams();
  const { user } = useAuth();
  
  // --- CHANGE 1: Video is now OFF by default ---
  const [isVideoOn, setIsVideoOn] = useState(false); 
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'Dr. Sharma', message: 'Welcome. Today\'s class will be audio-first to ensure stability.', time: '10:00 AM', isTeacher: true },
    { id: 2, user: 'Priya', message: 'Got it, sir. Audio is clear!', time: '10:01 AM', isTeacher: false }
  ]);

  const participants = [
    { id: 1, name: 'Dr. Sharma', role: 'teacher', isPresenting: true, isMuted: false },
    { id: 2, name: 'Priya Singh', role: 'student', isPresenting: false, isMuted: true },
    { id: 3, name: 'Rahul Verma', role: 'student', isPresenting: false, isMuted: true },
  ];

  const classMaterials = [
    { id: 1, name: 'Calculus Notes - Chapter 5.pdf', type: 'pdf', size: '2.4 MB' },
    { id: 2, name: 'Practice Problems.zip', type: 'zip', size: '1.8 MB' }
  ];

  const handleFeatureClick = (feature) => {
    toast({
      title: "Feature Coming Soon",
      description: `The "${feature}" feature is not yet implemented.`
    });
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: chatMessages.length + 1,
        user: user?.name || 'You',
        message: chatMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isTeacher: user?.role === 'teacher'
      };
      setChatMessages([...chatMessages, newMessage]);
      setChatMessage('');
    }
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    toast({
      title: isVideoOn ? "Camera turned off" : "Camera turned on",
      description: `You are ${isVideoOn ? 'no longer' : 'now'} sharing your camera.`
    });
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    toast({
      title: isAudioOn ? "Microphone muted" : "Microphone unmuted"
    });
  };

  return (
    <>
      <Helmet>
        <title>Live Classroom - Low Bandwidth - VidGyan</title>
        <meta name="description" content="Audio-first live classroom with compressed visuals and stable chat for low-bandwidth areas." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        {/* Header */}
        <header className="glass-effect border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-white">Advanced Mathematics - Live</h1>
              {/* --- CHANGE 2: Added Low Bandwidth Indicator --- */}
              <Badge variant="outline" className="text-green-400 border-green-500/50 bg-green-500/10">
                <Signal className="w-4 h-4 mr-2 animate-pulse" />
                Low Bandwidth Mode
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-gray-300 text-sm">10:05 AM</span>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => handleFeatureClick('leaveClass')}
              >
                <PhoneOff className="w-4 h-4 mr-2" />
                Leave
              </Button>
            </div>
          </div>
        </header>

        <div className="flex h-[calc(100vh-80px)]">
          {/* Main Content Area */}
          <div className="flex-1 p-4 space-y-4">
            {/* Main Stage (Now Audio-First) */}
            <Card className="glass-effect border-white/20 h-[60%]">
              <CardContent className="p-0 h-full relative">
                <div className="w-full h-full bg-gradient-to-br from-blue-900/50 to-purple-900/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <img  
                    className="absolute inset-0 w-full h-full object-cover opacity-30" 
                    alt="Abstract presentation background"
                   src="https://images.unsplash.com/photo-1554147090-e1221a54a0e4?auto=format&fit=crop&w=1400&q=80" />
                  
                  <div className="relative z-10 text-center">
                    {/* --- CHANGE 3: Pulsing Avatar to show "speaking" --- */}
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="rounded-full p-2 ring-4 ring-blue-400 ring-opacity-75"
                    >
                      <Avatar className="w-24 h-24 mx-auto border-4 border-white/20">
                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=teacher" />
                        <AvatarFallback className="text-2xl">DS</AvatarFallback>
                      </Avatar>
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-white mt-4 mb-2">Dr. Sharma</h3>
                    <p className="text-gray-300">Presenting: Differential Equations</p>
                    <Badge variant="secondary" className="mt-2 bg-black/30">
                      <Mic className="w-4 h-4 mr-2 text-green-400 animate-pulse" />
                      Audio Live
                    </Badge>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-500/30">
                        Presenting
                      </span>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-white/20 text-white hover:bg-white/10"
                        onClick={() => handleFeatureClick('raiseHand')}
                      >
                        <Hand className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Participant Grid */}
            <Card className="glass-effect border-white/20 h-[35%]">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Participants ({participants.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-5 gap-3 h-full">
                  {participants.map((participant) => (
                    <div key={participant.id} className="relative">
                      <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg flex items-center justify-center relative overflow-hidden">
                        {/* If teacher, show pulsing audio avatar */}
                        {participant.role === 'teacher' ? (
                          <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="rounded-full ring-2 ring-blue-400"
                          >
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${participant.name}`} />
                              <AvatarFallback className="text-xs">DS</AvatarFallback>
                            </Avatar>
                          </motion.div>
                        ) : (
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${participant.name}`} />
                            <AvatarFallback className="text-xs">PS</AvatarFallback>
                          </Avatar>
                        )}
                        
                        {participant.isMuted && (
                          <div className="absolute bottom-1 right-1 p-1 bg-red-500/80 rounded-full">
                            <MicOff className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-gray-300 mt-1 truncate">{participant.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Control Bar (Video is now an option to turn ON) */}
            <div className="flex items-center justify-center gap-4 p-4 glass-effect rounded-lg border border-white/20">
              <Button
                variant={isVideoOn ? "default" : "secondary"} // Changed default variant
                size="lg"
                onClick={toggleVideo}
                className="rounded-full w-12 h-12 p-0"
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </Button>
              
              <Button
                variant={isAudioOn ? "default" : "destructive"}
                size="lg"
                onClick={toggleAudio}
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
            </div>
          </div>

          {/* Right Sidebar (Chat & Materials are essential low-bandwidth tools) */}
          <div className="w-80 border-l border-white/10 flex flex-col">
            {/* Chat Section */}
            <div className="flex-1 flex flex-col">
              <div className="p-4 border-b border-white/10">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Class Chat
                </h3>
              </div>
              
              <div className="flex-1 p-4 space-y-3 overflow-y-auto scrollbar-hide">
                {chatMessages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg ${
                      message.isTeacher 
                        ? 'bg-purple-500/20 border border-purple-500/30' 
                        : 'bg-blue-500/20 border border-blue-500/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-sm font-semibold ${
                        message.isTeacher ? 'text-purple-400' : 'text-blue-400'
                      }`}>
                        {message.user}
                      </span>
                      <span className="text-xs text-gray-400 ml-auto">{message.time}</span>
                    </div>
                    <p className="text-white text-sm">{message.message}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="p-4 border-t border-white/10">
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
              </div>
            </div>

            {/* Class Materials */}
            <div className="border-t border-white/10">
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5" />
                  Class Materials
                </h3>
                <div className="space-y-2">
                  {classMaterials.map((material) => (
                    <div key={material.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-blue-400" />
                        <div>
                          <p className="text-white text-sm font-medium">{material.name}</p>
                          <p className="text-gray-400 text-xs">{material.size}</p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleFeatureClick('downloadMaterial')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClassroomPage;