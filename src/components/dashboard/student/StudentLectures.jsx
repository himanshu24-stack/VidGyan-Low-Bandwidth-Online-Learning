import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlayCircle, Check, Clock, BookOpen } from 'lucide-react';

// This data is passed from the dashboard
const StudentLectures = ({ recentLectures, handleFeatureClick }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recentLectures && recentLectures.map((lecture) => (
        <Card key={lecture.title} className="glass-effect border-white/20 text-white flex flex-col">
          <CardHeader className="p-0">
            <div className="relative">
              <img src={lecture.imageUrl} alt={lecture.title} className="rounded-t-lg h-48 w-full object-cover opacity-80" />
              <Badge 
                variant="default" 
                className="absolute top-3 right-3 z-10 bg-red-600"
              >
                VIDEO
              </Badge>
              <Badge 
                variant="secondary" 
                className="absolute bottom-3 left-3 z-10 bg-black/50 text-white"
              >
                {lecture.duration}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-4 space-y-3">
            <h3 className="text-xl font-bold">{lecture.title}</h3>
            <div className="flex items-center gap-2 text-blue-300">
              <BookOpen className="w-4 h-4" />
              <span>{lecture.class}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>Recorded: {lecture.date}</span>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
            {lecture.watched ? (
              <div className="flex items-center gap-2 text-green-400">
                <Check className="w-5 h-5" />
                <span className="font-medium">Watched</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-gray-400">
                <span>Not Watched</span>
              </div>
            )}
            <Button 
              onClick={() => handleFeatureClick(`Watch ${lecture.title}`)}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 pulse-glow"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              Watch Now
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default StudentLectures;