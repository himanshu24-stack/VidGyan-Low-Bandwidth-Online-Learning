import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { 
  Users, 
  Upload, 
  Calendar, 
  Megaphone, 
  Search,
  FileText,
  Plus,
  CheckCircle,
  BarChart3,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/use-toast';
import DashboardLayout from '@/components/DashboardLayout';
import { useDropzone } from 'react-dropzone'; // We will use this library for drag-and-drop

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'students', label: 'Manage Students', icon: Users },
    { id: 'uploads', label: 'Upload Files', icon: Upload },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'announcements', label: 'Announcements', icon: Megaphone }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab setActiveTab={setActiveTab} />; // Pass setActiveTab to allow navigation
      case 'students':
        return <StudentsTab />;
      case 'uploads':
        return <UploadsTab />;
      case 'attendance':
        return <AttendanceTab />;
      case 'announcements':
        return <AnnouncementsTab />;
      default:
        return <OverviewTab setActiveTab={setActiveTab} />;
    }
  };

  return (
    <>
      <Helmet>
        <title>Faculty Dashboard - Smart Classroom</title>
        <meta name="description" content="Comprehensive faculty dashboard for managing students, uploading materials, and tracking attendance" />
      </Helmet>
      
      <DashboardLayout
        user={user}
        sidebarItems={sidebarItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        title="Faculty Dashboard"
      >
        {renderContent()}
      </DashboardLayout>
    </>
  );
};

// --- Child Components for Tabs ---

const OverviewTab = ({ setActiveTab }) => {
  const { getStudents, getFiles, getAnnouncements } = useAuth();
  const students = getStudents();
  const files = getFiles();
  const announcements = getAnnouncements();

  const stats = [
    { title: 'Total Students', value: students.length, icon: Users },
    { title: 'Uploaded Files', value: files.length, icon: FileText },
    { title: 'Announcements', value: announcements.length, icon: Megaphone },
    { title: 'Avg. Attendance', value: '87%', icon: Calendar },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="stats-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
       <div className="glass-effect rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button onClick={() => setActiveTab('uploads')} className="btn-secondary h-16 text-lg">Upload New File</Button>
          <Button onClick={() => setActiveTab('attendance')} className="btn-secondary h-16 text-lg">Take Attendance</Button>
          <Button onClick={() => setActiveTab('announcements')} className="btn-secondary h-16 text-lg">Make Announcement</Button>
        </div>
      </div>
    </div>
  );
}

const StudentsTab = () => {
    const { getStudents } = useAuth();
    const students = getStudents();
    const [searchTerm, setSearchTerm] = useState('');
    
    const filteredStudents = students.filter(student =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.enrollmentNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Manage Students</h3>
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                    type="text"
                    placeholder="Search by name or enrollment number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-12"
                />
            </div>
            <div className="glass-effect rounded-xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-white/10">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Enrollment No.</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map(student => (
                            <tr key={student.id} className="border-b border-white/10 last:border-b-0">
                                <td className="p-4">{student.name}</td>
                                <td className="p-4">{student.enrollmentNumber}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs ${student.isVerified ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                                        {student.isVerified ? 'Verified' : 'Pending'}
                                    </span>
                                </td>
                                <td className="p-4">
                                    {!student.isVerified && (
                                        <Button variant="ghost" size="sm" onClick={() => toast({ title: "Student Verified!" })}>
                                            <CheckCircle className="w-4 h-4 mr-2"/>
                                            Approve
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

const UploadsTab = () => {
  const [files, setFiles] = useState([]);

  const onDrop = useCallback((acceptedFiles) => {
    // Add new files to the existing list
    setFiles(prevFiles => [...prevFiles, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.ms-powerpoint': ['.ppt'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'video/mp4': ['.mp4'],
      'audio/mpeg': ['.mp3']
    }
  });

  const removeFile = (fileToRemove) => {
    setFiles(prevFiles => prevFiles.filter(file => file !== fileToRemove));
  };

  const handleUpload = () => {
    if (files.length === 0) {
      toast({ title: "No files selected", description: "Please add files to upload.", variant: "destructive" });
      return;
    }
    // In a real app, you would send the 'files' array to your server here.
    toast({ title: "Simulating Upload...", description: `${files.length} file(s) are being "uploaded".` });
    // Clear the file list after "upload"
    setTimeout(() => {
      setFiles([]);
      toast({ title: "Upload Complete!", description: "The files have been added to the student portal." });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white">Upload Learning Materials</h3>
      
      <div {...getRootProps()} className={`file-upload-zone ${isDragActive ? 'bg-blue-500/20 border-blue-400' : ''}`}>
        <input {...getInputProps()} />
        <Upload className="w-12 h-12 text-white/50 mx-auto mb-4" />
        {isDragActive ? (
          <p className="text-lg font-semibold text-blue-300">Drop the files here...</p>
        ) : (
          <p className="text-white/70">Drag & drop files here, or click to select files (PDF, PPT, MP4, MP3)</p>
        )}
      </div>

      {files.length > 0 && (
        <div className="glass-effect rounded-xl p-6">
          <h4 className="text-lg font-semibold text-white mb-4">Selected Files ({files.length})</h4>
          <div className="space-y-3">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between bg-white/10 p-3 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-300" />
                  <span className="text-white">{file.name}</span>
                  <span className="text-white/60 text-sm">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeFile(file)}>
                  <X className="w-4 h-4 text-red-400" />
                </Button>
              </div>
            ))}
          </div>
          <Button onClick={handleUpload} className="btn-primary w-full mt-6 text-lg py-4">
            <Upload className="w-5 h-5 mr-2" />
            Upload {files.length} File(s)
          </Button>
        </div>
      )}
    </div>
  );
};


const AttendanceTab = () => (
  <div>
    <h3 className="text-2xl font-bold text-white mb-4">Take Attendance</h3>
    <div className="glass-effect rounded-xl p-8 text-center">
      <p className="text-white/70">Attendance tracking feature is coming soon.</p>
      <Button onClick={() => toast({ title: "🚧 Feature not implemented" })} className="mt-4 btn-primary">Request This Feature</Button>
    </div>
  </div>
);

const AnnouncementsTab = () => (
  <div>
    <h3 className="text-2xl font-bold text-white mb-4">Make Announcements</h3>
    <div className="glass-effect rounded-xl p-8 text-center">
      <p className="text-white/70">Announcements feature is coming soon.</p>
      <Button onClick={() => toast({ title: "🚧 Feature not implemented" })} className="mt-4 btn-primary">Request This Feature</Button>
    </div>
  </div>
);

export default TeacherDashboard;