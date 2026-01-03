import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  MonitorPlay, // Logo
  Video, 
  Download, 
  Users,     // <-- SAFE ICON (from LoginPage)
  Brain,     // <-- SAFE ICON (from LoginPage)
  Shield,
  Award,
  Star
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  // --- YOUR TEAM INFORMATION ---
  const teamInfo = {
    teamName: "EduInnovators", 
    teamId: "T-801",           
    mentor: {
      name: "Dr. [Mentor's Name]", 
      role: "Faculty Advisor / Project Mentor",
      avatar: "M" 
    },
    members: [
      { name: "Your Name", role: "Team Lead / Project Manager", avatar: "YN" },
      { name: "Member 2 Name", role: "Frontend Developer", avatar: "M2" },
      { name: "Member 3 Name", role: "Backend Developer", avatar: "M3" },
      { name: "Member 4 Name", role: "UI/UX Designer", avatar: "M4" },
      { name: "Member 5 Name", role: "QA Engineer", avatar: "M5" },
      { name: "Member 6 Name", role: "Database Admin", avatar: "M6" },
    ]
  };

  // --- UPDATED FEATURES (with 100% safe icons) ---
  const features = [
    {
      title: "Audio-First Live Lectures",
      description: "Prioritizes crystal-clear audio and compressed visuals that remain stable even on low-speed and unstable village data plans. Engage live without frustrating lag.",
      icon: Video,
      color: "text-blue-400"
    },
    {
      title: "Low-Bandwidth Interaction",
      description: "Fully functional quizzes, polls, and discussion boards that work seamlessly at low speeds, ensuring every student can participate, interact, and submit work.",
      icon: Users, // <-- FIXED: This icon is safe
      color: "text-green-400"
    },
    {
      title: "Asynchronous Access",
      description: "Optimized for offline study. Get highly-compressed, small-sized lecture recordings perfect for downloading on limited data plans during off-peak hours.",
      icon: Download,
      color: "text-purple-400"
    },
    {
      title: "Access Anywhere",
      description: "Works perfectly on any device, from entry-level smartphones to desktops. Faculty can teach from anywhere, and students can learn without needing expensive hardware.",
      icon: Brain, // <-- FIXED: This icon is safe (from LoginPage)
      color: "text-cyan-400"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Welcome to VidGyan - The Low-Bandwidth Classroom Solution</title>
        <meta name="description" content="VidGyan bridges the urban-rural learning divide, delivering expert lectures on AI, VLSI, and more to rural colleges over low-speed internet." />
      </Helmet>

      {/* Changed background to the neutral dark one to match your other pages */}
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white overflow-y-auto">
        
        {/* 1. Header Navigation */}
        <header className="sticky top-0 z-50 glass-effect border-b border-white/10">
          <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
            {/* Logo & Platform Name */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <MonitorPlay className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">VidGyan</span>
            </div>
            
            {/* Navigation Links & Login Button */}
            <div className="flex items-center gap-6">
              <a href="#features" className="text-gray-300 hover:text-white text-sm hidden sm:block">Features</a>
              <a href="#why-us" className="text-gray-300 hover:text-white text-sm hidden sm:block">Why Us?</a>
              <a href="#team" className="text-gray-300 hover:text-white text-sm hidden sm:block">Our Team</a>
              <Button onClick={() => navigate('/login')} className="pulse-glow bg-gradient-to-r from-blue-500 to-purple-600">
                Login / Sign Up
              </Button>
            </div>
          </nav>
        </header>

        {/* Main Content Area */}
        <main className="container mx-auto px-4">
          
          {/* 2. Hero Section */}
          <motion.section 
            className="grid lg:grid-cols-2 gap-12 items-center py-24 sm:py-32"
          >
            {/* Left Column (Text & CTA) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 text-center lg:text-left"
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white">
                Welcome to <span className="gradient-text">VidGyan</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl">
                Bridging the Urban-Rural Learning Divide.
              </p>
              <p className="text-lg text-gray-400">
                VidGyan delivers expert instruction in specialized fields like AI and VLSI directly to rural diploma colleges.
                Built specifically for **low-bandwidth environments**, our platform ensures reliable learning where others fail.
              </p>
              <Button 
                size="lg" 
                className="text-lg py-7 px-10 pulse-glow bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                onClick={() => navigate('/login')}
              >
                Get Started Now
              </Button>
            </motion.div>
            
            {/* Right Column (Hero Image) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
                alt="Students learning on laptops"
                className="rounded-2xl shadow-2xl glass-effect border border-white/10"
              />
            </motion.div>
          </motion.section>

          {/* 3. Features Section */}
          <motion.section 
            id="features" 
            className="py-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-center mb-12">
              A Solution Built for <span className="gradient-text">Real-World Challenges</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="glass-effect border-white/20 hover:border-white/30 transition-all h-full flex flex-col">
                  <CardContent className="p-6 text-center flex-1 flex flex-col justify-start">
                    <div>
                      <feature.icon className={`w-12 h-12 ${feature.color} mx-auto mb-4`} />
                      <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.section>

          {/* 4. "WHY CHOOSE US?" SECTION */}
          <motion.section 
            id="why-us" 
            className="py-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column (Image) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1543269865-cbf42732369e?auto=format&fit=crop&w=1400&q=80"
                  alt="Students collaborating"
                  className="rounded-2xl shadow-2xl glass-effect border border-white/10"
                />
              </motion.div>
              
              {/* Right Column (Text & Bullets) */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className="text-4xl font-bold text-white">
                  Designed for <span className="gradient-text">Accessibility & Sustainability</span>
                </h2>
                <p className="text-lg text-gray-300">
                  VidGyan is a lightweight ecosystem designed to support every role in your institution without waiting for large capital investments.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Shield className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-white">For Institutes</h3>
                      <p className="text-gray-400">A financially sustainable, software-only solution. No costly licenses or specialized hardware required, making expert education scalable for all.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Award className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-white">For Faculty</h3>
                      <p className="text-gray-400">A simple platform with a minimal learning curve. City-based experts can easily deliver lectures to any rural campus without technical barriers.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-white">For Students</h3>
                      <p className="text-gray-400">Never miss a class due to bad connectivity. Our blend of live engagement and lightweight, downloadable recordings ensures you always have access to learning.</p>
                    </div>
                  </li>
                </ul>
              </motion.div>
            </div>
          </motion.section>

          {/* 5. Team Information Section */}
          <motion.section 
            id="team" 
            className="py-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Meet Our <span className="gradient-text">Team</span>
              </h2>
              <p className="text-lg text-gray-300">
                Team: <span className="font-bold text-white">{teamInfo.teamName}</span> (ID: <span className="font-bold text-white">{teamInfo.teamId}</span>)
              </p>
            </div>
            
            <h3 className="text-3xl font-bold text-center mb-8">
              Our <span className="gradient-text">Mentor</span>
            </h3>
            <div className="flex justify-center mb-16">
              <Card className="glass-effect border-white/20 text-center hover:border-white/40 transition-all w-full max-w-sm">
                <CardContent className="p-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-4 text-4xl font-bold">
                    {teamInfo.mentor.avatar}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{teamInfo.mentor.name}</h3>
                  <p className="text-yellow-300">{teamInfo.mentor.role}</p>
                </CardContent>
              </Card>
            </div>

            <h3 className="text-3xl font-bold text-center mb-12">
              Our <span className="gradient-text">Members</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamInfo.members.map((member, index) => (
                <Card key={index} className="glass-effect border-white/20 text-center hover:border-white/40 transition-all">
                  <CardContent className="p-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4 text-4xl font-bold">
                      {member.avatar}
                    </div>
                    <h3 className="text-xl font-semibold text-white">{member.name}</h3>
                    <p className="text-cyan-300">{member.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <motion.p 
              className="text-center text-lg text-gray-300 max-w-3xl mx-auto mt-16"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              We are a passionate team of <strong>2nd Year (3rd Semester)</strong> students
              from <strong>[Your College Name Here]</strong>, dedicated to 
              innovating the future of education.
            </motion.p>
          </motion.section>

        </main>

        {/* 6. Footer */}
        <footer className="border-t border-white/10 mt-16">
          <div className="container mx-auto px-4 py-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} VidGyan. All rights reserved.</p>
            <p>Built with ❤️ by {teamInfo.teamName}.</p>
          </div>
        </footer>

      </div>
    </>
  );
};

export default LandingPage;