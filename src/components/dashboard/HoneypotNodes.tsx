import { motion } from 'framer-motion';
import { honeypotNodes, HoneypotNode } from '@/lib/honeypotData';
import { 
  Globe, 
  Server, 
  Activity, 
  Shield, 
  AlertTriangle,
  Cpu,
  HardDrive,
  Wifi,
  MapPin,
  Clock,
  Zap
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

const statusColors = {
  'online': 'bg-emerald-500',
  'offline': 'bg-slate-500',
  'maintenance': 'bg-amber-500',
  'under-attack': 'bg-red-500',
};

const statusBadgeVariant = {
  'online': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'offline': 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  'maintenance': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'under-attack': 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse',
};

const countryFlags: Record<string, string> = {
  'NL': '🇳🇱',
  'DE': '🇩🇪',
  'CN': '🇨🇳',
  'BR': '🇧🇷',
  'VN': '🇻🇳',
  'IN': '🇮🇳',
};

function NodeCard({ node, index }: { node: HoneypotNode; index: number }) {
  const [metrics, setMetrics] = useState({
    cpuUsage: node.cpuUsage,
    memoryUsage: node.memoryUsage,
    networkIn: node.networkIn,
    attacksToday: node.attacksToday,
  });

  // Simulate real-time metric updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpuUsage: Math.min(100, Math.max(5, prev.cpuUsage + (Math.random() * 10 - 5))),
        memoryUsage: Math.min(100, Math.max(10, prev.memoryUsage + (Math.random() * 6 - 3))),
        networkIn: Math.max(0, prev.networkIn + (Math.random() * 50 - 20)),
        attacksToday: prev.attacksToday + (Math.random() > 0.7 ? 1 : 0),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const timeSinceAttack = () => {
    const diff = Date.now() - new Date(node.lastAttack).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={cn(
        "rounded-xl border bg-card p-4 relative overflow-hidden transition-all hover:shadow-lg",
        node.status === 'under-attack' && "border-red-500/50 shadow-red-500/10"
      )}
    >
      {/* Status indicator */}
      <div className={cn(
        "absolute top-0 left-0 w-full h-1",
        statusColors[node.status]
      )} />

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{countryFlags[node.countryCode]}</span>
          <div>
            <h3 className="font-semibold text-foreground text-sm">{node.name}</h3>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {node.city}, {node.country}
            </div>
          </div>
        </div>
        <Badge className={cn("text-[10px] border", statusBadgeVariant[node.status])}>
          {node.status === 'under-attack' && <Zap className="h-3 w-3 mr-1" />}
          {node.status.toUpperCase()}
        </Badge>
      </div>

      {/* Services */}
      <div className="flex flex-wrap gap-1 mb-3">
        {node.services.slice(0, 4).map(service => (
          <span 
            key={service} 
            className="px-1.5 py-0.5 text-[10px] rounded bg-primary/10 text-primary"
          >
            {service}
          </span>
        ))}
        {node.services.length > 4 && (
          <span className="px-1.5 py-0.5 text-[10px] rounded bg-muted text-muted-foreground">
            +{node.services.length - 4}
          </span>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-muted-foreground flex items-center gap-1">
              <Cpu className="h-3 w-3" /> CPU
            </span>
            <span className="text-foreground">{Math.round(metrics.cpuUsage)}%</span>
          </div>
          <Progress value={metrics.cpuUsage} className="h-1" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-muted-foreground flex items-center gap-1">
              <HardDrive className="h-3 w-3" /> RAM
            </span>
            <span className="text-foreground">{Math.round(metrics.memoryUsage)}%</span>
          </div>
          <Progress value={metrics.memoryUsage} className="h-1" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
        <div className="text-center">
          <p className="text-lg font-bold text-foreground">{Math.round(metrics.attacksToday)}</p>
          <p className="text-[10px] text-muted-foreground">Today</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-foreground">{node.activeSessions}</p>
          <p className="text-[10px] text-muted-foreground">Sessions</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-emerald-500">{node.uptime}%</p>
          <p className="text-[10px] text-muted-foreground">Uptime</p>
        </div>
      </div>

      {/* Last Attack */}
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-border text-[10px]">
        <span className="text-muted-foreground flex items-center gap-1">
          <Clock className="h-3 w-3" /> Last Attack
        </span>
        <span className={cn(
          node.status === 'under-attack' ? "text-red-400" : "text-foreground"
        )}>
          {timeSinceAttack()}
        </span>
      </div>
    </motion.div>
  );
}

export function HoneypotNodes() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-border bg-card p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Global Honeypot Network</h3>
            <p className="text-sm text-muted-foreground">Real-time node status across 6 countries</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-muted-foreground">Online</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-muted-foreground">Under Attack</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span className="text-muted-foreground">Maintenance</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {honeypotNodes.map((node, index) => (
          <NodeCard key={node.id} node={node} index={index} />
        ))}
      </div>
    </motion.div>
  );
}
