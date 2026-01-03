import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

// This component receives the 'assignments' prop from the dashboard
const StudentAssignments = ({ assignments, handleFeatureClick }) => {

  // Helper function to color-code the priority badge
  const getPriorityClass = (priority) => {
    if (priority === 'high') return 'bg-red-600 hover:bg-red-600 border-red-600 text-white';
    if (priority === 'medium') return 'bg-yellow-500 hover:bg-yellow-500 border-yellow-500 text-white';
    return 'bg-gray-500 hover:bg-gray-500 border-gray-500 text-white';
  };

  // Helper function to style the status badge
  const getStatusClass = (status) => {
    if (status === 'pending') return 'text-yellow-400 border-yellow-400/50 bg-yellow-400/10';
    if (status === 'submitted') return 'text-green-400 border-green-400/50 bg-green-400/10';
    return 'text-gray-400 border-gray-400/50 bg-gray-400/10';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Check if assignments exist AND has items, then map them */}
      {assignments && assignments.length > 0 ? (
        assignments.map((assignment) => (
          <Card key={assignment.title} className="glass-effect border-white/20 text-white flex flex-col justify-between">
            <CardHeader>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <CardTitle className="text-xl font-bold">{assignment.title}</CardTitle>
                  <CardDescription className="text-blue-300 pt-1">{assignment.class}</CardDescription>
                </div>
                <Badge className={getPriorityClass(assignment.priority)}>
                  {assignment.priority}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>Due: {assignment.dueDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={`font-medium ${getStatusClass(assignment.status)}`}>
                  {assignment.status === 'pending' ? 
                    <AlertTriangle className="w-4 h-4 mr-2" /> : 
                    <CheckCircle className="w-4 h-4 mr-2" />
                  }
                  {assignment.status}
                </Badge>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                variant={assignment.status === 'pending' ? 'default' : 'secondary'}
                onClick={() => handleFeatureClick('submitAssignment')}
              >
                <FileText className="w-4 h-4 mr-2" />
                {assignment.status === 'pending' ? 'Submit Work' : 'View Submission'}
              </Button>
            </CardFooter>
          </Card>
        ))
      ) : (
        // This will show if the assignments array is empty
        <Card className="glass-effect border-white/20 p-6 md:col-span-3">
          <div className="text-center text-gray-300 py-12">
            <FileText className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No Assignments</h2>
            <p>You have no pending or submitted assignments. Great job!</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default StudentAssignments;