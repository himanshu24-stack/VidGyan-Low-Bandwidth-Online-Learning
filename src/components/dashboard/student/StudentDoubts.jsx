import React from 'react';
import { Card } from '@/components/ui/card';
import { MessageCircleWarning } from 'lucide-react';

const StudentDoubts = () => (
  <Card className="glass-effect border-white/20 p-6">
    <div className="text-center text-gray-300 py-12">
      <MessageCircleWarning className="w-16 h-16 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-white mb-2">Doubts & Discussion</h2>
      <p>The discussion forum is coming soon.</p>
    </div>
  </Card>
);
export default StudentDoubts;