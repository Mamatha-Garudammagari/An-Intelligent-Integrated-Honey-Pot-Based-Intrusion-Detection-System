import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { generateTimeSeriesData, TimeSeriesData } from '@/lib/mockData';
import { Activity, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function AttackChart() {
  const [data, setData] = useState<TimeSeriesData[]>(generateTimeSeriesData(24));
  const [isLive, setIsLive] = useState(true);

  // Real-time data simulation
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setData(prevData => {
        const newData = [...prevData];
        // Update the last entry with new values
        const lastEntry = newData[newData.length - 1];
        const variation = Math.floor(Math.random() * 20) - 10;
        lastEntry.attacks = Math.max(20, lastEntry.attacks + variation);
        lastEntry.blocked = Math.floor(lastEntry.attacks * (0.65 + Math.random() * 0.25));
        return [...newData];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const totalStats = useMemo(() => {
    const totalAttacks = data.reduce((sum, d) => sum + d.attacks, 0);
    const totalBlocked = data.reduce((sum, d) => sum + d.blocked, 0);
    const blockRate = ((totalBlocked / totalAttacks) * 100).toFixed(1);
    return { totalAttacks, totalBlocked, blockRate };
  }, [data]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-xl border border-border bg-card p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Attack Timeline</h3>
            <p className="text-sm text-muted-foreground">Last 24 hours monitoring (00:00–23:00)</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right text-xs">
            <p className="text-muted-foreground">Block Rate</p>
            <p className="font-semibold text-cyber-green">{totalStats.blockRate}%</p>
          </div>
          <Badge 
            className={`${isLive ? 'bg-cyber-green/20 text-cyber-green border-cyber-green/30 animate-pulse' : 'bg-muted text-muted-foreground'}`}
          >
            <span className="flex items-center gap-1">
              {isLive && <RefreshCw className="h-3 w-3 animate-spin" />}
              {isLive ? 'LIVE' : 'PAUSED'}
            </span>
          </Badge>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
        <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-2">
          <p className="text-xs text-muted-foreground">Total Attacks</p>
          <p className="text-lg font-bold text-red-400">{totalStats.totalAttacks.toLocaleString()}</p>
        </div>
        <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-2">
          <p className="text-xs text-muted-foreground">Blocked</p>
          <p className="text-lg font-bold text-green-400">{totalStats.totalBlocked.toLocaleString()}</p>
        </div>
        <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/20 p-2">
          <p className="text-xs text-muted-foreground">Peak Hour</p>
          <p className="text-lg font-bold text-cyan-400">
            {data.reduce((max, d) => d.attacks > max.attacks ? d : max, data[0]).time}
          </p>
        </div>
      </div>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="attackGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="blockedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 20%)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="hsl(215, 20%, 65%)"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: 'hsl(217, 33%, 25%)' }}
              interval={2}
            />
            <YAxis 
              stroke="hsl(215, 20%, 65%)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => value.toLocaleString()}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222, 47%, 9%)',
                border: '1px solid hsl(217, 33%, 20%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)',
                padding: '12px',
              }}
              labelStyle={{ color: 'hsl(215, 20%, 65%)', marginBottom: '8px' }}
              formatter={(value: number, name: string) => [
                value.toLocaleString(), 
                name === 'attacks' ? 'Total Attacks' : 'Blocked Attacks'
              ]}
              labelFormatter={(label) => `Hour: ${label}`}
            />
            <Legend 
              verticalAlign="top"
              align="right"
              wrapperStyle={{ paddingBottom: '10px' }}
              formatter={(value) => (
                <span style={{ color: 'hsl(215, 20%, 65%)', fontSize: '12px' }}>
                  {value === 'attacks' ? 'Total Attacks' : 'Blocked Attacks'}
                </span>
              )}
            />
            <Area
              type="monotone"
              dataKey="attacks"
              name="attacks"
              stroke="hsl(0, 84%, 60%)"
              fill="url(#attackGradient)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: 'hsl(0, 84%, 60%)', stroke: '#fff', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="blocked"
              name="blocked"
              stroke="hsl(142, 76%, 45%)"
              fill="url(#blockedGradient)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: 'hsl(142, 76%, 45%)', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
