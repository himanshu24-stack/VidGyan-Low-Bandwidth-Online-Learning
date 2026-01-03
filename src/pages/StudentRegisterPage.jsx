import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { MonitorPlay, ArrowLeft, Home } from 'lucide-react';

const StudentRegisterPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    enrollmentNumber: '',
    email: '',
    mobileNumber: '',
    college: '',
    branch: '',
    semester: '',
    password: '',
    confirmPassword: '',
  });
  
  const [loading, setLoading] = useState(false);
  const { login } = useAuth(); // We keep this to potentially use, but won't call it
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.enrollmentNumber) {
        toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
        return;
      }
    } else if (step === 2) {
      if (!formData.email || !formData.mobileNumber) {
        toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
        return;
      }
    } else if (step === 3) {
      if (!formData.college || !formData.branch || !formData.semester) {
        toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
        return;
      }
    }
    setStep(s => s + 1);
  };

  const prevStep = () => {
    setStep(s => s - 1);
  };

  const getStepTitle = () => {
    switch (step) {
      case 1: return "PERSONAL DETAILS";
      case 2: return "CONTACT INFORMATION";
      case 3: return "ACADEMIC DETAILS";
      case 4: return "CREATE SECURITY";
      default: return "";
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!formData.password || !formData.confirmPassword) {
      toast({ title: "Error", description: "Please create a password", variant: "destructive" });
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast({ title: "Error", description: "Passwords do not match", variant: "destructive" });
      return;
    }
    
    setLoading(true);
    
    // Simulate API call to register the user
    setTimeout(() => {
      // In a real app, the server would save the user data here.
      // We are NO LONGER logging the user in.
      
      // --- CHANGE 1: REMOVED login(userData) ---
      
      toast({ 
        title: "Success!", 
        // --- CHANGE 2: UPDATED TOAST MESSAGE ---
        description: "Account created successfully. Please log in to continue." 
      });
      
      // --- CHANGE 3: NAVIGATE TO LOGIN PAGE ---
      navigate('/login'); 
      
      setLoading(false);
    }, 1000);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <Input
              name="fullName"
              placeholder="Student Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
            <Input
              name="enrollmentNumber"
              placeholder="Enrollment Number"
              value={formData.enrollmentNumber}
              onChange={handleChange}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <Input
              name="email"
              type="email"
              placeholder="Student Email"
              value={formData.email}
              onChange={handleChange}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
            <Input
              name="mobileNumber"
              type="tel"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={handleChange}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <Input
              name="college"
              placeholder="College Name"
              value={formData.college}
              onChange={handleChange}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
            <Select name="branch" onValueChange={(value) => handleSelectChange('branch', value)}>
              <SelectTrigger className="bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Select your branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cs">COMPUTER SCIENCE</SelectItem>
                <SelectItem value="it">INFORMATION TECHNOLOGY</SelectItem>
                <SelectItem value="ec">ELECTRONICS & COMMUNICATION</SelectItem>
                <SelectItem value="mech">MECHANICAL ENGINEERING</SelectItem>
                <SelectItem value="civil">CIVIL ENGINEERING</SelectItem>
                <SelectItem value="elec">ELECTRICAL ENGINEERING</SelectItem>
              </SelectContent>
            </Select>
            <Select name="semester" onValueChange={(value) => handleSelectChange('semester', value)}>
              <SelectTrigger className="bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Select your semester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1st Semester</SelectItem>
                <SelectItem value="2">2nd Semester</SelectItem>
                <SelectItem value="3">3rd Semester</SelectItem>
                <SelectItem value="4">4th Semester</SelectItem> 
                <SelectItem value="5">5th Semester</SelectItem>
                <SelectItem value="6">6th Semester</SelectItem>
                <SelectItem value="7">7th Semester</SelectItem>
                <SelectItem value="8">8th Semester</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>
        );
      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <Input
              name="password"
              type="password"
              placeholder="Create Password"
              value={formData.password}
              onChange={handleChange}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
            <Input
              name="confirmPassword"
              type="password"
              placeholder="Re-enter Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Student Registration - VidGyan</title>
        <meta name="description" content="Create a new student account for VidGyan." />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
        
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 sm:gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="text-gray-300 hover:text-white uppercase font-bold tracking-wide"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate('/login')} className="uppercase font-bold tracking-wide">
            Sign In
          </Button>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl floating-animation"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl floating-animation" style={{ animationDelay: '2s' }}></div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <Card className="w-full max-w-md glass-effect border-white/20">
            <CardHeader className="text-center space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center justify-center gap-3"
              >
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                  <MonitorPlay className="w-8 h-8 text-white" />
                </div>
                <span className="text-3xl font-bold gradient-text">VidGyan</span>
              </motion.div>
              
              <CardTitle className="text-2xl font-bold text-white">
                Student Registration
              </CardTitle>
              <CardDescription className="text-blue-300 uppercase tracking-wider font-medium">
                Step {step} of 4: {getStepTitle()}
              </CardDescription>

              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <motion.div 
                  className="bg-blue-500 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / 4) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleRegister} className="overflow-hidden">
                <AnimatePresence mode="wait">
                  {renderStep()}
                </AnimatePresence>
                
                <div className="flex justify-between items-center mt-6">
                  <div>
                    {step > 1 && (
                      <Button type="button" variant="outline" onClick={prevStep} className="bg-white/10 border-white/20 text-white hover:bg-white/20 uppercase font-bold tracking-wide">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                    )}
                  </div>
                  
                  <div>
                    {step < 4 ? (
                      <Button type="button" onClick={nextStep} className="bg-gradient-to-r from-blue-500 to-purple-600 pulse-glow uppercase font-bold tracking-wide">
                        Next
                      </Button>
                    ) : (
                      <Button type="submit" disabled={loading} className="bg-gradient-to-r from-green-500 to-cyan-500 pulse-glow uppercase font-bold tracking-wide">
                        {loading ? "Registering..." : "Complete Registration"}
                      </Button>
                    )}
                  </div>
                </div>
              </form>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-400">
                  Already have an account?
                  <Button variant="link" className="text-blue-300 uppercase font-bold tracking-wide" onClick={() => navigate('/login')}>
                    Sign In
                  </Button>
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default StudentRegisterPage;