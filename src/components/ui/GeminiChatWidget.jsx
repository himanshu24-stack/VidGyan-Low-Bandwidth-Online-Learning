import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, Send, X, User, Minus } from 'lucide-react'; // <-- 1. Imported Minus icon
import { ScrollArea } from '@/components/ui/scroll-area';

const GeminiChatWidget = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! I am VidGyan's AI assistant. How can I help you with your studies today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if(viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const userQuestion = input; // Store the question
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const botResponse = {
        sender: 'bot',
        // Updated response to be more dynamic
        text: `This is a simulated AI response about "${userQuestion}". In a real project, this text would come from the Gemini API.`
      };
      setIsLoading(false);
      setMessages(prev => [...prev, botResponse]);
    }, 1500);
  };

  return (
    // --- 2. UPDATED WRAPPER ---
    // Added drag props and updated animations
    <motion.div
      drag // <-- Makes it draggable
      dragMomentum={false} // Stops it from "sliding" after drag
      dragHandle=".drag-handle" // Defines that only the header can be dragged
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="fixed bottom-24 right-8 z-50" 
    >
      <Card className="w-80 h-[500px] glass-effect border-white/20 flex flex-col shadow-2xl">
        {/* --- 3. UPDATED HEADER --- */}
        {/* Added "drag-handle" class and the new minimize/close buttons */}
        <CardHeader className="drag-handle flex flex-row items-center justify-between p-4 border-b border-white/10 cursor-move">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600">
                <Bot className="w-5 h-5 text-white" />
              </AvatarFallback>
            </Avatar>
            <CardTitle className="text-lg font-bold text-white">Ask VidGyan AI</CardTitle>
          </div>
          <div className="flex items-center">
            {/* Both buttons call onClose, which minimizes the chat */}
            <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400 hover:text-white cursor-pointer">
              <Minus className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400 hover:text-red-500 cursor-pointer">
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 p-0 overflow-hidden">
          <ScrollArea ref={scrollAreaRef} className="h-full p-4">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'bot' && (
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600">
                        <Bot className="w-5 h-5 text-white" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`p-3 rounded-lg max-w-[80%] ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-slate-700 text-white rounded-bl-none'
                  }`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                  {msg.sender === 'user' && (
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarFallback className="bg-cyan-600">
                        <User className="w-5 h-5 text-white" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              <AnimatePresence>
                {isLoading && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }} 
                    className="flex gap-3 justify-start"
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600">
                        <Bot className="w-5 h-5 text-white" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="p-3 rounded-lg bg-slate-700 rounded-bl-none">
                      <div className="flex gap-1 items-center">
                        <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce"></span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollArea>
        </CardContent>
        
        <CardFooter className="p-4 border-t border-white/10">
          <form onSubmit={handleSendMessage} className="flex w-full gap-2">
            <Input 
              placeholder="Type your question..." 
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default GeminiChatWidget;