import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  BarChart3, 
  Brain,
  Settings, 
  Shield,
  Moon,
  Sun,
  LogOut,
  Network,
  KeyRound,
  FileText,
  Bell,
  Database,
  Lock,
  Bug,
  Puzzle,
  Scale,
  ChevronDown,
  ChevronRight,
  Globe,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const mainNavItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/live-logs', icon: Activity, label: 'Live Logs' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/ml-classification', icon: Brain, label: 'ML Classification' },
];

const securityNavItems = [
  { path: '/network-security', icon: Network, label: 'Network Security' },
  { path: '/access-control', icon: KeyRound, label: 'Access Control' },
  { path: '/logging', icon: FileText, label: 'Logging & Monitoring' },
  { path: '/alerts', icon: Bell, label: 'Alerts' },
  { path: '/decoy-data', icon: Database, label: 'Decoy Data' },
  { path: '/system-hardening', icon: Lock, label: 'System Hardening' },
  { path: '/malware', icon: Bug, label: 'Malware Containment' },
  { path: '/deception', icon: Puzzle, label: 'Deception' },
  { path: '/compliance', icon: Scale, label: 'Compliance' },
];

export function Sidebar() {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const [securityExpanded, setSecurityExpanded] = useState(true);

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 glass-sidebar overflow-hidden">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-20 items-center gap-3 border-b border-slate-700/50 px-4">
          <div className="relative">
            <Shield className="h-8 w-8 text-cyber-cyan" />
            <div className="absolute inset-0 animate-pulse opacity-50">
              <Shield className="h-8 w-8 text-cyber-cyan" />
            </div>
          </div>
          <div>
            <h1 className="font-bold text-white text-sm">II-HBDS</h1>
            <p className="text-[10px] text-slate-400 leading-tight">Honeypot Based<br/>Detection System</p>
          </div>
        </div>

        {/* Global Status */}
        <div className="px-3 py-2 border-b border-slate-700/50">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-slate-800/50">
            <Globe className="h-3.5 w-3.5 text-cyber-cyan" />
            <span className="text-[10px] text-slate-400">6 Nodes Active</span>
            <span className="ml-auto flex items-center gap-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyber-green"></span>
              </span>
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {/* Main Navigation */}
          {mainNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all',
                  isActive
                    ? 'bg-cyber-cyan/20 text-cyber-cyan neon-border'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}

          {/* Security Section */}
          <div className="pt-4">
            <button
              onClick={() => setSecurityExpanded(!securityExpanded)}
              className="flex w-full items-center justify-between px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider"
            >
              <span>Security</span>
              {securityExpanded ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </button>
            
            {securityExpanded && (
              <div className="space-y-0.5 mt-1">
                {securityNavItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
                        isActive
                          ? 'bg-cyber-cyan/20 text-cyber-cyan'
                          : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                      )}
                    >
                      <item.icon className="h-3.5 w-3.5" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="pt-2">
            <Link
              to="/settings"
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all',
                location.pathname === '/settings'
                  ? 'bg-cyber-cyan/20 text-cyber-cyan neon-border'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
              )}
            >
              <Settings className="h-4 w-4" />
              Settings
            </Link>
          </div>
        </nav>

        {/* System Status */}
        <div className="border-t border-slate-700/50 p-3">
          <div className="rounded-lg bg-slate-800/50 p-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-green"></span>
              </span>
              <span className="text-cyber-green">All Systems Operational</span>
            </div>
          </div>
        </div>

        {/* Theme & Logout */}
        <div className="border-t border-slate-700/50 p-3 space-y-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="w-full justify-start gap-2 text-slate-400 hover:text-white text-xs"
          >
            {isDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </Button>
          <Link to="/">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-2 text-slate-400 hover:text-cyber-red text-xs"
            >
              <LogOut className="h-3 w-3" />
              Sign Out
            </Button>
          </Link>
        </div>
      </div>
    </aside>
  );
}
