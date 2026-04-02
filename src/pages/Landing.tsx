import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, ChevronRight, Activity, Lock, Eye, Cpu, Globe, Server, Brain, Zap } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen gradient-cyber cyber-grid relative overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute inset-0 gradient-hero pointer-events-none" />
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyber-blue/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-purple/5 rounded-full blur-3xl" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Shield className="h-10 w-10 text-cyber-cyan" />
            <div className="absolute inset-0 animate-ping">
              <Shield className="h-10 w-10 text-cyber-cyan/30" />
            </div>
          </div>
          <div>
            <span className="text-xl font-bold text-white">II-HBDS</span>
            <p className="text-xs text-slate-400">Honeypot Based Detection System</p>
          </div>
        </div>
        <Link to="/login">
          <Button variant="outline" className="glass border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10">
            Sign In
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass border-cyber-cyan/30"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-green"></span>
            </span>
            <span className="text-sm text-cyber-cyan">6 Global Nodes Active • Real-time Monitoring</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="text-white">An Intelligent Integrated</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-cyan to-cyber-purple neon-text">
              Honeypot Based Detection System
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-6"
          >
            Enterprise-grade deception-based cybersecurity system with global honeypot deployment 
            across Netherlands, Germany, China, Brazil, Vietnam, and India. Powered by advanced 
            machine learning for real-time threat detection and behavioral analysis.
          </motion.p>

          {/* Node Locations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {[
              { flag: '🇳🇱', name: 'Amsterdam' },
              { flag: '🇩🇪', name: 'Frankfurt' },
              { flag: '🇨🇳', name: 'Shanghai' },
              { flag: '🇧🇷', name: 'São Paulo' },
              { flag: '🇻🇳', name: 'Ho Chi Minh' },
              { flag: '🇮🇳', name: 'Mumbai' },
            ].map((node) => (
              <div key={node.name} className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border-slate-700/50">
                <span>{node.flag}</span>
                <span className="text-sm text-slate-300">{node.name}</span>
                <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></span>
              </div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/login">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyber-blue to-cyber-cyan hover:from-cyber-blue/90 hover:to-cyber-cyan/90 text-white font-semibold px-8 py-6 text-lg neon-blue group"
              >
                Access Dashboard
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button 
                size="lg" 
                variant="outline"
                className="glass border-slate-600 text-slate-300 hover:bg-slate-800/50 font-semibold px-8 py-6 text-lg"
              >
                <Globe className="mr-2 h-5 w-5" />
                View Live Demo
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-6xl mx-auto px-4"
        >
          {[
            { icon: Globe, title: 'Global Deployment', desc: '6 countries, real-time sync' },
            { icon: Brain, title: 'ML Classification', desc: 'AI-powered threat analysis' },
            { icon: Server, title: 'Multi-Service Traps', desc: 'SSH, HTTP, FTP, SMTP, RDP' },
            { icon: Zap, title: 'Instant Alerts', desc: 'Critical threat notifications' },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="glass-card rounded-xl p-6 text-center hover:neon-border transition-all duration-300 group"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-cyber-blue/20 flex items-center justify-center group-hover:bg-cyber-cyan/20 transition-colors">
                <feature.icon className="h-6 w-6 text-cyber-cyan" />
              </div>
              <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Enterprise Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 max-w-4xl mx-auto px-4"
        >
          <h2 className="text-2xl font-bold text-white text-center mb-8">Enterprise-Ready Features</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Real-time Monitoring',
              'Behavioral Analysis',
              'Threat Intelligence',
              'Compliance Reports',
              'API Integration',
              'Custom Alerts',
              'Role-Based Access',
              'Audit Logging',
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan"></span>
                {feature}
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-slate-500 text-sm">
        <p>Intelligent Integrated Honeypot Based Detection System</p>
        <p className="text-xs mt-1">Enterprise Cybersecurity Dashboard</p>
      </footer>
    </div>
  );
};

export default Landing;
