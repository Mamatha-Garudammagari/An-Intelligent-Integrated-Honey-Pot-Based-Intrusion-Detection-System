import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, AlertCircle, CheckCircle2, Clock, MapPin, Zap, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface SecurityAlert {
  id: string;
  type: 'critical' | 'warning';
  title: string;
  message: string;
  nodeLocation: string;
  nodeName: string;
  timestamp: string;
  status: 'active' | 'resolved';
  attackType: string;
  sourceIP: string;
  attempts?: number;
}

const alertStyles = {
  critical: {
    icon: AlertTriangle,
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    badge: 'bg-red-500/20 text-red-400 border-red-500/30',
    glow: 'shadow-red-500/20',
  },
  warning: {
    icon: AlertCircle,
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    glow: 'shadow-amber-500/20',
  },
};

const generateSecurityAlert = (): SecurityAlert => {
  const alertTemplates = [
    {
      type: 'critical' as const,
      title: 'Multiple Failed SSH Login Attempts',
      message: 'Detected 47 failed SSH login attempts in the last 5 minutes',
      attackType: 'Brute Force',
    },
    {
      type: 'critical' as const,
      title: 'Malware File Upload Detected',
      message: 'Suspicious file upload blocked: bot.sh contains known malware signature',
      attackType: 'Malware Upload',
    },
    {
      type: 'critical' as const,
      title: 'DDoS Attack Pattern Identified',
      message: 'High volume of requests from distributed IPs targeting port 80',
      attackType: 'DDoS',
    },
    {
      type: 'warning' as const,
      title: 'Brute Force Behavior Detected',
      message: 'Repeated credential attempts with common password patterns',
      attackType: 'Credential Stuffing',
    },
    {
      type: 'warning' as const,
      title: 'Port Scan Activity',
      message: 'Sequential port scanning detected from external IP',
      attackType: 'Reconnaissance',
    },
    {
      type: 'critical' as const,
      title: 'SQL Injection Attempt',
      message: 'Malicious SQL payload detected in HTTP request parameter',
      attackType: 'SQL Injection',
    },
    {
      type: 'warning' as const,
      title: 'Suspicious Command Execution',
      message: 'Command injection attempt blocked: wget malware download',
      attackType: 'Command Injection',
    },
  ];

  const nodes = [
    { name: 'Amsterdam Node', location: 'Netherlands' },
    { name: 'Frankfurt Node', location: 'Germany' },
    { name: 'Shanghai Node', location: 'China' },
    { name: 'São Paulo Node', location: 'Brazil' },
    { name: 'Ho Chi Minh Node', location: 'Vietnam' },
    { name: 'Mumbai Node', location: 'India' },
  ];

  const template = alertTemplates[Math.floor(Math.random() * alertTemplates.length)];
  const node = nodes[Math.floor(Math.random() * nodes.length)];

  return {
    id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    ...template,
    nodeName: node.name,
    nodeLocation: node.location,
    timestamp: new Date().toISOString(),
    status: 'active',
    sourceIP: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    attempts: template.type === 'critical' ? Math.floor(Math.random() * 50) + 20 : undefined,
  };
};

export function SecurityAlerts() {
  const [alerts, setAlerts] = useState<SecurityAlert[]>([]);

  const addNewAlert = useCallback(() => {
    const newAlert = generateSecurityAlert();
    setAlerts(prev => [newAlert, ...prev.slice(0, 14)]);
  }, []);

  const resolveAlert = useCallback((alertId: string) => {
    setAlerts(prev =>
      prev.map(a => (a.id === alertId ? { ...a, status: 'resolved' as const } : a))
    );
  }, []);

  // Generate initial alerts
  useEffect(() => {
    const initialAlerts = Array.from({ length: 8 }, () => generateSecurityAlert());
    setAlerts(initialAlerts);
  }, []);

  // Real-time alert generation
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.4) {
        addNewAlert();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [addNewAlert]);

  const activeAlerts = alerts.filter(a => a.status === 'active');
  const criticalCount = activeAlerts.filter(a => a.type === 'critical').length;
  const warningCount = activeAlerts.filter(a => a.type === 'warning').length;

  const formatTime = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const seconds = Math.floor(diff / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-xl border border-border bg-card p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-amber-500" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Security Alerts</h3>
            <p className="text-sm text-muted-foreground">Real-time threat notifications</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {criticalCount > 0 && (
            <Badge className="bg-red-500/20 text-red-400 border-red-500/30 animate-pulse">
              {criticalCount} Critical
            </Badge>
          )}
          {warningCount > 0 && (
            <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">
              {warningCount} Warning
            </Badge>
          )}
        </div>
      </div>

      <ScrollArea className="h-[420px] pr-3">
        <AnimatePresence mode="popLayout">
          <div className="space-y-2">
            {alerts.map((alert, index) => {
              const style = alertStyles[alert.type];
              const Icon = style.icon;

              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -30, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 30, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  className={cn(
                    "p-3 rounded-lg border transition-all shadow-lg",
                    style.bg,
                    style.border,
                    style.glow,
                    alert.status === 'resolved' && "opacity-50"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn("p-1.5 rounded", style.bg)}>
                      <Icon className={cn("h-4 w-4", style.text)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <Badge className={cn("text-[10px] border", style.badge)}>
                            {alert.type.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-[10px]">
                            {alert.attackType}
                          </Badge>
                        </div>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTime(alert.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-foreground mb-1">{alert.title}</p>
                      <p className="text-xs text-muted-foreground mb-2">{alert.message}</p>
                      <div className="flex items-center justify-between text-[10px]">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {alert.nodeName} ({alert.nodeLocation})
                          </span>
                          <span className="font-mono text-cyber-cyan">{alert.sourceIP}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {alert.status === 'active' ? (
                            <>
                              <span className="flex items-center gap-1 text-amber-400">
                                <Zap className="h-3 w-3" /> Active
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-5 px-2 text-[10px]"
                                onClick={() => resolveAlert(alert.id)}
                              >
                                Resolve
                              </Button>
                            </>
                          ) : (
                            <span className="flex items-center gap-1 text-emerald-400">
                              <CheckCircle2 className="h-3 w-3" /> Resolved
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      </ScrollArea>
    </motion.div>
  );
}
