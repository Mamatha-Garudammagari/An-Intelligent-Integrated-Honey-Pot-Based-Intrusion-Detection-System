import { motion } from 'framer-motion';
import { honeypotAlerts, HoneypotAlert } from '@/lib/honeypotData';
import { AlertTriangle, Info, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

const alertStyles = {
  critical: {
    icon: AlertTriangle,
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    badge: 'bg-red-500/20 text-red-400 border-red-500/30',
  },
  warning: {
    icon: AlertCircle,
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  },
  info: {
    icon: Info,
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  },
};

function AlertItem({ alert, index }: { alert: HoneypotAlert; index: number }) {
  const style = alertStyles[alert.type];
  const Icon = style.icon;

  const formatTime = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={cn(
        "p-3 rounded-lg border transition-all",
        style.bg,
        style.border,
        alert.resolved && "opacity-50"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("p-1.5 rounded", style.bg)}>
          <Icon className={cn("h-4 w-4", style.text)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <Badge className={cn("text-[10px] border", style.badge)}>
              {alert.type.toUpperCase()}
            </Badge>
            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(alert.timestamp)}
            </span>
          </div>
          <p className="text-sm text-foreground mb-1">{alert.message}</p>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">{alert.nodeName}</span>
            {alert.resolved && (
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Resolved
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AlertsFeed() {
  const activeAlerts = honeypotAlerts.filter(a => !a.resolved);
  const criticalCount = activeAlerts.filter(a => a.type === 'critical').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-xl border border-border bg-card p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Security Alerts</h3>
            <p className="text-sm text-muted-foreground">Real-time threat notifications</p>
          </div>
        </div>
        {criticalCount > 0 && (
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30 animate-pulse">
            {criticalCount} Critical
          </Badge>
        )}
      </div>

      <ScrollArea className="h-[400px] pr-3">
        <div className="space-y-2">
          {honeypotAlerts.slice(0, 15).map((alert, index) => (
            <AlertItem key={alert.id} alert={alert} index={index} />
          ))}
        </div>
      </ScrollArea>
    </motion.div>
  );
}
