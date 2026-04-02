import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Wifi, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogEntry {
  id: number;
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
}

const typeColors = {
  info: 'text-cyber-blue',
  warning: 'text-cyber-yellow',
  error: 'text-cyber-red',
  success: 'text-cyber-green',
};

const messages = [
  { message: 'Connection attempt from 185.220.101.45:22', type: 'warning' as const },
  { message: 'SSH brute force detected - 15 attempts/min', type: 'error' as const },
  { message: 'Blocked IP: 45.142.120.92', type: 'success' as const },
  { message: 'New session initiated: cowrie.session.started', type: 'info' as const },
  { message: 'Command executed: cat /etc/passwd', type: 'warning' as const },
  { message: 'Malware download attempt blocked', type: 'error' as const },
  { message: 'Session terminated: timeout', type: 'info' as const },
  { message: 'Port scan detected from 91.240.118.172', type: 'warning' as const },
  { message: 'ML model classified attack as: Brute Force', type: 'info' as const },
  { message: 'Threat intelligence updated', type: 'success' as const },
];

export function LiveFeed() {
  // Initialize with some entries immediately
  const [entries, setEntries] = useState<LogEntry[]>(() => {
    return messages.slice(0, 5).map((msg, i) => ({
      id: Date.now() - (i * 1000),
      timestamp: new Date(Date.now() - i * 60000).toLocaleTimeString(),
      message: msg.message,
      type: msg.type,
    }));
  });
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Simulate live log entries
    const interval = setInterval(() => {
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      const newEntry: LogEntry = {
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        message: randomMessage.message,
        type: randomMessage.type,
      };

      setEntries(prev => [newEntry, ...prev.slice(0, 9)]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      className="rounded-xl border border-border bg-card overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Live Activity Feed</span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi className={cn('h-4 w-4', isConnected ? 'text-cyber-green' : 'text-cyber-red')} />
          <span className={cn('text-xs', isConnected ? 'text-cyber-green' : 'text-cyber-red')}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      <div className="h-[280px] overflow-y-auto bg-background/50 p-3 terminal-text">
        <AnimatePresence mode="popLayout">
          {entries.length === 0 ? (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <AlertCircle className="mr-2 h-4 w-4" />
              Waiting for activity...
            </div>
          ) : (
            entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="mb-1"
              >
                <span className="text-muted-foreground text-xs">[{entry.timestamp}]</span>{' '}
                <span className={cn('text-xs', typeColors[entry.type])}>
                  {entry.message}
                </span>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
