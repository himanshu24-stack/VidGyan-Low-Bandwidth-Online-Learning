
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { Video, MessageSquare, Download, Calendar, Clock, TrendingUp } from 'lucide-react';

const StudentClasses = ({ t, enrolledClasses, handleFeatureClick }) => {
  const handleJoinClass = (classId) => {
    toast({
      title: "Joining Class",
      description: "Redirecting to classroom..."
    });
  };

  return (
    <div className="grid gap-6">
      {enrolledClasses.map((classItem, index) => (
        <motion.div
          key={classItem.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card className="glass-effect border-white/20 hover:border-white/30 transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">{classItem.name}</CardTitle>
                  <CardDescription className="text-gray-300">
                    {classItem.teacher} • {classItem.subject}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 font-semibold">{classItem.progress}%</span>
                  </div>
                  <div className="w-24 bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" 
                      style={{ width: `${classItem.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {classItem.schedule}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Next: {new Date(classItem.nextClass).toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Button 
                  size="sm" 
                  className="bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30"
                  onClick={() => handleJoinClass(classItem.id)}
                >
                  <Video className="w-4 h-4 mr-2" />
                  {t('joinClass')}
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={() => handleFeatureClick('classChat')}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  {t('classChat')}
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10"
                  onClick={() => handleFeatureClick('classMaterials')}
                >
                  <Download className="w-4 h-4 mr-2" />
                  {t('classMaterials')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default StudentClasses;
