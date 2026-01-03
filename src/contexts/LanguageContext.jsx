
import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    // Common
    login: 'Login',
    logout: 'Logout',
    dashboard: 'Dashboard',
    profile: 'Profile',
    settings: 'Settings',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    loading: 'Loading...',
    
    // Auth
    email: 'Email',
    password: 'Password',
    role: 'Role',
    admin: 'Admin',
    teacher: 'Teacher',
    student: 'Student',
    selectRole: 'Select Role',
    welcomeBack: 'Welcome Back',
    loginSubtitle: 'Sign in to your EduConnect account',
    
    // Dashboard
    totalStudents: 'Total Students',
    totalTeachers: 'Total Teachers',
    totalClasses: 'Total Classes',
    activeClasses: 'Active Classes',
    myClasses: 'My Classes',
    assignments: 'Assignments',
    attendance: 'Attendance',
    performance: 'Performance',
    
    // Classes
    className: 'Class Name',
    subject: 'Subject',
    schedule: 'Schedule',
    createClass: 'Create Class',
    joinClass: 'Join Class',
    liveClass: 'Live Class',
    recordedLectures: 'Recorded Lectures',
    classMaterials: 'Class Materials',
    
    // Features
    uploadNotes: 'Upload Notes',
    takeAttendance: 'Take Attendance',
    giveAssignment: 'Give Assignment',
    startLiveClass: 'Start Live Class',
    screenShare: 'Screen Share',
    classChat: 'Class Chat',
    aiSummary: 'AI Summary',
    staffMeeting: 'Staff Meeting',
    
    // Messages
    featureNotImplemented: '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀'
  },
  hi: {
    // Common
    login: 'लॉगिन',
    logout: 'लॉगआउट',
    dashboard: 'डैशबोर्ड',
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्स',
    save: 'सेव करें',
    cancel: 'रद्द करें',
    delete: 'डिलीट करें',
    edit: 'एडिट करें',
    add: 'जोड़ें',
    search: 'खोजें',
    loading: 'लोड हो रहा है...',
    
    // Auth
    email: 'ईमेल',
    password: 'पासवर्ड',
    role: 'भूमिका',
    admin: 'एडमिन',
    teacher: 'शिक्षक',
    student: 'छात्र',
    selectRole: 'भूमिका चुनें',
    welcomeBack: 'वापस स्वागत है',
    loginSubtitle: 'अपने EduConnect खाते में साइन इन करें',
    
    // Dashboard
    totalStudents: 'कुल छात्र',
    totalTeachers: 'कुल शिक्षक',
    totalClasses: 'कुल कक्षाएं',
    activeClasses: 'सक्रिय कक्षाएं',
    myClasses: 'मेरी कक्षाएं',
    assignments: 'असाइनमेंट',
    attendance: 'उपस्थिति',
    performance: 'प्रदर्शन',
    
    // Classes
    className: 'कक्षा का नाम',
    subject: 'विषय',
    schedule: 'समय सारणी',
    createClass: 'कक्षा बनाएं',
    joinClass: 'कक्षा में शामिल हों',
    liveClass: 'लाइव कक्षा',
    recordedLectures: 'रिकॉर्डेड व्याख्यान',
    classMaterials: 'कक्षा सामग्री',
    
    // Features
    uploadNotes: 'नोट्स अपलोड करें',
    takeAttendance: 'उपस्थिति लें',
    giveAssignment: 'असाइनमेंट दें',
    startLiveClass: 'लाइव कक्षा शुरू करें',
    screenShare: 'स्क्रीन शेयर',
    classChat: 'कक्षा चैट',
    aiSummary: 'AI सारांश',
    staffMeeting: 'स्टाफ मीटिंग',
    
    // Messages
    featureNotImplemented: '🚧 यह फीचर अभी तक लागू नहीं किया गया है—लेकिन चिंता न करें! आप इसे अपने अगले प्रॉम्प्ट में रिक्वेस्ट कर सकते हैं! 🚀'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const value = {
    language,
    setLanguage,
    t,
    toggleLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
