import { motion } from 'framer-motion';
import { attackLogs } from '@/lib/mockData';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { AlertTriangle, Shield, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const riskStyles = {
  Low: 'bg-cyber-blue/20 text-cyber-blue border-cyber-blue/30',
  Medium: 'bg-cyber-yellow/20 text-cyber-yellow border-cyber-yellow/30',
  High: 'bg-cyber-red/20 text-cyber-red border-cyber-red/30',
};

export function RecentAttacks() {
  const recentLogs = attackLogs.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="rounded-xl border border-border bg-card"
    >
      <div className="flex items-center justify-between border-b border-border p-6">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-cyber-orange" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Recent Attacks</h3>
            <p className="text-sm text-muted-foreground">Latest intrusion attempts</p>
          </div>
        </div>
        <Link to="/live-logs">
          <Button variant="outline" size="sm">View All</Button>
        </Link>
      </div>

      <div className="divide-y divide-border">
        {recentLogs.map((log, index) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                'rounded-lg p-2',
                log.riskLevel === 'High' ? 'bg-cyber-red/20' : 'bg-cyber-blue/20'
              )}>
                <Shield className={cn(
                  'h-4 w-4',
                  log.riskLevel === 'High' ? 'text-cyber-red' : 'text-cyber-blue'
                )} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-foreground">{log.sourceIP}</span>
                  <Badge variant="outline" className={cn('text-xs', riskStyles[log.riskLevel])}>
                    {log.riskLevel}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{log.attackType}</p>
              </div>
            </div>
            <div className="text-right">
              <Badge className="text-xs bg-cyber-cyan/20 text-cyber-cyan">
                {log.targetedService}
              </Badge>
              <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
