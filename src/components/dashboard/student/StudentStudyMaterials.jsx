import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Share2, 
  Eye, 
  User, 
  Calendar, 
  HardDrive, 
  Database, 
  Code,
  FileText
} from 'lucide-react';

// Data now ONLY includes PDF and Presentation
const materialsData = [
  {
    id: 2,
    type: 'PDF',
    icon: FileText,
    title: 'Database Normalization Guide',
    description: 'Complete PDF guide explaining database normalization forms (1NF, 2NF, 3NF, BCNF) with step-by-step examples...',
    subject: 'Database Management',
    teacher: 'Prof. Meera Patel',
    date: '8/1/2025',
    size: '5 MB',
    downloads: 67,
    tags: ['normalization', 'database-design', 'sql'],
    subjectIcon: Database,
  },
  {
    id: 3,
    type: 'PRESENTATION',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    title: 'JavaScript ES6 Features',
    description: 'Interactive presentation covering modern JavaScript features including arrow functions, promises, classes, and more...',
    subject: 'Web Technology',
    teacher: 'Mr. Arjun Singh',
    date: '5/1/2025',
    size: '12 MB',
    downloads: 38,
    tags: ['javascript', 'es6', 'web-development'],
    subjectIcon: Code,
  },
];

const StudentStudyMaterials = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {materialsData.map((item) => (
        <Card key={item.id} className="glass-effect border-white/20 flex flex-col">
          <CardHeader className="p-0 relative">
            <Badge 
              variant="default" 
              className={`absolute top-3 right-3 z-10 ${
                item.type === 'PDF' ? 'bg-blue-600' : 'bg-purple-600'
              }`}
            >
              {item.type}
            </Badge>

            {item.imageUrl ? (
              <img src={item.imageUrl} alt={item.title} className="rounded-t-lg h-48 w-full object-cover opacity-80" />
            ) : (
              <div className="h-48 w-full flex items-center justify-center bg-slate-800 rounded-t-lg">
                <item.icon className="w-16 h-16 text-gray-500" />
              </div>
            )}
          </CardHeader>
          
          <CardContent className="flex-1 p-4 space-y-3">
            <h3 className="text-xl font-bold text-white">{item.title}</h3>
            <p className="text-sm text-gray-300">{item.description}</p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <item.subjectIcon className="w-4 h-4" />
                <span>{item.subject}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <User className="w-4 h-4" />
                <span>{item.teacher}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>{item.date}</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 flex justify-between text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4" />
                <span>{item.size}</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span>{item.downloads} downloads</span>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-3">
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-gray-300 border-gray-600">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
          
          <CardFooter className="p-4">
            <Button className="w-full mr-2" variant="secondary">
              <Eye className="w-4 h-4 mr-2" />
              View
            </Button>
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="ml-2">
              <Share2 className="w-4 h-4" />
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default StudentStudyMaterials;