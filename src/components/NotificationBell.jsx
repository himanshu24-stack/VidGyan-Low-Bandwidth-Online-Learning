import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Bell, FileText, Video, Book } from 'lucide-react';
import { Separator } from "@/components/ui/separator";

// Static data for the notifications as you requested
const notifications = [
  {
    icon: FileText,
    text: "New assignment 'Calculus Set 3' is due Friday.",
    time: "2h ago",
    color: "text-blue-400"
  },
  {
    icon: Video,
    text: "New lecture 'Intro to AI Ethics' was uploaded.",
    time: "4h ago",
    color: "text-red-400"
  },
  {
    icon: Book,
    text: "New study material 'Database Guide PDF' was added.",
    time: "1d ago",
    color: "text-green-400"
  },
];

const NotificationBell = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white relative">
          <Bell className="w-5 h-5" />
          {/* Notification Dot */}
          <div className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900 animate-pulse"></div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 glass-effect border-white/20 text-white" align="end">
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white mb-2">Notifications</h3>
          <div className="space-y-4">
            {notifications.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <item.icon className={`w-6 h-6 flex-shrink-0 mt-1 ${item.color}`} />
                <div>
                  <p className="text-sm text-white leading-tight">{item.text}</p>
                  <p className="text-xs text-gray-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <Separator className="my-4 bg-white/20" />
          <Button variant="outline" className="w-full">View All Notifications</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationBell;