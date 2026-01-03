import React from 'react';
import { motion } from 'framer-motion';
import { LogOut, Menu, X, GraduationCap, Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/use-toast';
import { useNavigate, NavLink } from 'react-router-dom';

const DashboardLayout = ({ children, user, sidebarItems, title }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out Successfully",
      description: "You have been logged out of your account."
    });
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <motion.aside
        animate={{ x: sidebarOpen ? 0 : '-100%' }}
        transition={{ duration: 0.3 }}
        className="fixed lg:static top-0 left-0 h-full w-64 glass-effect z-50 flex-shrink-0 lg:translate-x-0"
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center space-x-2 mb-8">
            <GraduationCap className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold gradient-text">Smart Classroom</span>
          </div>

          <div className="bg-white/5 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">{user.name}</p>
                <p className="text-white/60 text-sm capitalize">{user.role}</p>
              </div>
            </div>
          </div>

          <nav className="space-y-2 flex-grow">
            {sidebarItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === `/${user.role}`}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto">
            <Button onClick={handleLogout} variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10">
              <LogOut className="w-5 h-5 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="glass-effect border-b border-white/10 p-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-white">
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <h1 className="text-2xl font-bold text-white">{title}</h1>
            </div>
            {/* Header Right Side... */}
          </div>
        </header>
        <main className="p-6 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;