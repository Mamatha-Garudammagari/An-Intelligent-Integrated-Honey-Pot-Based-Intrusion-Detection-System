import { motion } from 'framer-motion';
import { globalStats } from '@/lib/honeypotData';
import { 
  Globe, 
  Server, 
  Shield, 
  Activity,
  AlertTriangle,
  Ban,
  TrendingUp,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  delay: number;
}

function StatItem({ icon, label, value, subValue, variant = 'default', delay }: StatItemProps) {
  const variantStyles = {
    default: 'bg-primary/10 text-primary',
    success: 'bg-emerald-500/10 text-emerald-500',
    warning: 'bg-amber-500/10 text-amber-500',
    danger: 'bg-red-500/10 text-red-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
    >
      <div className={cn("p-2 rounded-lg", variantStyles[variant])}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
        {subValue && <p className="text-[10px] text-muted-foreground">{subValue}</p>}
      </div>
    </motion.div>
  );
}

export function GlobalStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-border bg-card p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Activity className="h-5 w-5 text-primary" />
        <div>
          <h3 className="text-lg font-semibold text-foreground">Global Network Statistics</h3>
          <p className="text-sm text-muted-foreground">Aggregated metrics from all honeypot nodes</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatItem
          icon={<Server className="h-4 w-4" />}
          label="Total Nodes"
          value={globalStats.totalNodes}
          subValue={`${globalStats.onlineNodes} online`}
          variant="default"
          delay={0}
        />
        <StatItem
          icon={<Zap className="h-4 w-4" />}
          label="Attacks Today"
          value={globalStats.totalAttacksToday.toLocaleString()}
          variant="danger"
          delay={0.05}
        />
        <StatItem
          icon={<Shield className="h-4 w-4" />}
          label="Total Attacks"
          value={`${(globalStats.totalAttacks / 1000).toFixed(0)}K`}
          subValue="All time"
          variant="warning"
          delay={0.1}
        />
        <StatItem
          icon={<TrendingUp className="h-4 w-4" />}
          label="Avg Uptime"
          value={`${globalStats.avgUptime}%`}
          variant="success"
          delay={0.15}
        />
        <StatItem
          icon={<Activity className="h-4 w-4" />}
          label="Active Sessions"
          value={globalStats.totalActiveSessions}
          variant="default"
          delay={0.2}
        />
        <StatItem
          icon={<Ban className="h-4 w-4" />}
          label="Blocked IPs"
          value={globalStats.totalBlockedIPs}
          variant="success"
          delay={0.25}
        />
        <StatItem
          icon={<AlertTriangle className="h-4 w-4" />}
          label="Under Attack"
          value={globalStats.nodesUnderAttack}
          subValue="nodes"
          variant="danger"
          delay={0.3}
        />
        <StatItem
          icon={<Globe className="h-4 w-4" />}
          label="Countries"
          value={6}
          subValue="deployed"
          variant="default"
          delay={0.35}
        />
      </div>
    </motion.div>
  );
}
