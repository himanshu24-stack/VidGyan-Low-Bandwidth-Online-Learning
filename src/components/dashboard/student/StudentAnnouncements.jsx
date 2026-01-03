import React from 'react';
import { Card } from '@/components/ui/card';
import { Megaphone } from 'lucide-react';

const StudentAnnouncements = () => (
  <Card className="glass-effect border-white/20 p-6">
    <div className="text-center text-gray-300 py-12">
      <Megaphone className="w-16 h-16 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-white mb-2">Announcements</h2>
      <p>No new announcements right now. Check back later!</p>
    </div>
  </Card>
);
export default StudentAnnouncements;