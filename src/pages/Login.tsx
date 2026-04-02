import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Mail, Lock, ArrowLeft, Eye, EyeOff, Globe } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: 'Welcome to II-HIDS',
      description: 'Successfully authenticated. Connecting to global honeypot network...',
    });

    navigate('/dashboard');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen gradient-cyber cyber-grid relative overflow-hidden flex items-center justify-center">
      {/* Gradient overlays */}
      <div className="absolute inset-0 gradient-hero pointer-events-none" />
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-cyber-blue/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyber-cyan/10 rounded-full blur-3xl animate-pulse-slow" />

      {/* Back button */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-slate-400 hover:text-cyber-cyan transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="glass-card rounded-2xl p-8 neon-border">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <Shield className="h-16 w-16 text-cyber-cyan" />
              <div className="absolute inset-0 animate-ping opacity-30">
                <Shield className="h-16 w-16 text-cyber-cyan" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white">II-HBDS Access Portal</h1>
            <p className="text-slate-400 text-sm mt-1">Intelligent Integrated Honeypot Based Detection System</p>
            
            {/* Node Status */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <Globe className="h-4 w-4 text-cyber-cyan" />
              <span className="text-xs text-slate-400">6 Global Nodes</span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-green"></span>
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyber-cyan focus:ring-cyber-cyan/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-300">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyber-cyan focus:ring-cyber-cyan/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-cyber-blue to-cyber-cyan hover:from-cyber-blue/90 hover:to-cyber-cyan/90 text-white font-semibold py-6 neon-blue"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Connecting to Network...
                </span>
              ) : (
                'Access Dashboard'
              )}
            </Button>
          </form>

          {/* Enterprise notice */}
          <div className="mt-6 pt-6 border-t border-slate-700/50 text-center">
            <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
              <p className="text-xs text-slate-400">
                🔒 Enterprise-grade security. All sessions are encrypted and monitored.
              </p>
            </div>
            <p className="text-slate-600 text-xs mt-3">
              Authorized personnel only. All access attempts are logged.
            </p>
          </div>
        </div>

        {/* Security indicators */}
        <div className="flex items-center justify-center gap-4 mt-6 text-slate-500 text-xs">
          <span className="flex items-center gap-1">
            <Lock className="h-3 w-3" />
            256-bit Encryption
          </span>
          <span className="flex items-center gap-1">
            <Shield className="h-3 w-3" />
            Secure Connection
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
