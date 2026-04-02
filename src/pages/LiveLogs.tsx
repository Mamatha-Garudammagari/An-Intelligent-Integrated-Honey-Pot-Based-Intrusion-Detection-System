import { useState, useMemo, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { attackLogs, AttackLog, services } from '@/lib/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { HoneypotTerminal } from '@/components/honeypot/HoneypotTerminal';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Search, Filter, Eye, Download, Terminal, Activity, Zap } from 'lucide-react';

const riskStyles = {
  Low: 'bg-cyber-blue/20 text-cyber-blue border-cyber-blue/30',
  Medium: 'bg-cyber-yellow/20 text-cyber-yellow border-cyber-yellow/30',
  High: 'bg-cyber-orange/20 text-cyber-orange border-cyber-orange/30',
  Critical: 'bg-cyber-red/20 text-cyber-red border-cyber-red/30',
};

const serviceStyles: Record<string, string> = {
  SSH: 'bg-cyber-purple/20 text-cyber-purple',
  Telnet: 'bg-cyber-orange/20 text-cyber-orange',
  HTTP: 'bg-cyber-cyan/20 text-cyber-cyan',
  FTP: 'bg-cyber-green/20 text-cyber-green',
  SMTP: 'bg-cyber-pink/20 text-cyber-pink',
  Reconnaissance: 'bg-blue-500/20 text-blue-400',
  Malware: 'bg-red-500/20 text-red-400',
  'Brute Force': 'bg-purple-500/20 text-purple-400',
  'XSS Attempt': 'bg-yellow-500/20 text-yellow-400',
  'Port Scan': 'bg-indigo-500/20 text-indigo-400',
  'SQL Injection': 'bg-rose-500/20 text-rose-400',
  DDoS: 'bg-orange-500/20 text-orange-400',
  'Credential Stuffing': 'bg-amber-500/20 text-amber-400',
  'Directory Traversal': 'bg-teal-500/20 text-teal-400',
};

function LogDetailDialog({ log }: { log: AttackLog }) {
  return (
    <DialogContent className="max-w-2xl bg-card border-border">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2 text-foreground">
          <Terminal className="h-5 w-5 text-cyber-cyan" />
          Attack Details - {log.id}
        </DialogTitle>
      </DialogHeader>
      
      <div className="grid grid-cols-2 gap-4 py-4">
        <div>
          <p className="text-sm text-muted-foreground">Source IP</p>
          <p className="font-mono text-foreground">{log.sourceIP}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Country</p>
          <p className="text-foreground">{log.sourceCountry}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Attack Type</p>
          <p className="text-foreground">{log.attackType}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Targeted Service</p>
          <p className="text-foreground">{log.targetedService}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Port</p>
          <p className="font-mono text-foreground">{log.port}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Session Duration</p>
          <p className="text-foreground">{log.sessionDuration}s</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Login Attempts</p>
          <p className="text-foreground">{log.loginAttempts || 'N/A'}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Timestamp</p>
          <p className="text-foreground">{format(new Date(log.timestamp), 'PPpp')}</p>
        </div>
        {log.nodeName && (
          <div>
            <p className="text-sm text-muted-foreground">Target Node</p>
            <p className="text-foreground">{log.nodeName}</p>
          </div>
        )}
      </div>

      <div className="rounded-lg bg-muted/50 p-4">
        <p className="text-sm font-medium text-foreground mb-2">Captured Command</p>
        <div className="font-mono text-sm text-cyber-cyan">
          <span className="text-muted-foreground">$</span> {log.command}
        </div>
      </div>
    </DialogContent>
  );
}

const LiveLogs = () => {
  const [logs, setLogs] = useState<AttackLog[]>(attackLogs);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [newLogCount, setNewLogCount] = useState(0);

  const handleNewLogEntry = useCallback((log: any) => {
    const newLog: AttackLog = {
      ...log,
      id: `ATK-${String(logs.length + 1).padStart(6, '0')}`,
    };
    setLogs(prev => [newLog, ...prev]);
    setNewLogCount(prev => prev + 1);

    // Reset new log count after animation
    setTimeout(() => setNewLogCount(0), 3000);
  }, [logs.length]);

  // Simulate real-time log additions
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const servicesList = services;
        const countries = ['China', 'Russia', 'United States', 'Brazil', 'India', 'Germany'];
        const newLog: AttackLog = {
          id: `ATK-${String(logs.length + 1).padStart(6, '0')}`,
          timestamp: new Date().toISOString(),
          sourceIP: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
          sourceCountry: countries[Math.floor(Math.random() * countries.length)],
          targetedService: servicesList[Math.floor(Math.random() * servicesList.length)],
          command: 'nmap -sS -sV target',
          riskLevel: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)] as any,
          attackType: 'Port Scan',
          protocol: 'TCP',
          port: 22,
        };
        setLogs(prev => [newLog, ...prev.slice(0, 99)]);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [logs.length]);

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchesSearch = 
        log.sourceIP.includes(search) || 
        log.attackType.toLowerCase().includes(search.toLowerCase()) ||
        log.sourceCountry.toLowerCase().includes(search.toLowerCase()) ||
        log.command.toLowerCase().includes(search.toLowerCase()) ||
        log.targetedService.toLowerCase().includes(search.toLowerCase());
      
      const matchesRisk = riskFilter === 'all' || log.riskLevel === riskFilter;
      const matchesService = serviceFilter === 'all' || log.targetedService === serviceFilter;

      return matchesSearch && matchesRisk && matchesService;
    });
  }, [logs, search, riskFilter, serviceFilter]);

  const exportLogs = () => {
    const csv = [
      ['ID', 'Timestamp', 'Source IP', 'Country', 'Service', 'Attack Type', 'Risk Level', 'Command', 'Node'],
      ...filteredLogs.map(log => [
        log.id,
        log.timestamp,
        log.sourceIP,
        log.sourceCountry,
        log.targetedService,
        log.attackType,
        log.riskLevel,
        log.command,
        log.nodeName || 'N/A',
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'honeypot_logs.csv';
    a.click();
  };

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">Live Logs</h1>
          {newLogCount > 0 && (
            <Badge className="bg-cyber-green/20 text-cyber-green border-cyber-green/30 animate-pulse">
              +{newLogCount} new
            </Badge>
          )}
        </div>
        <p className="text-muted-foreground">Real-time honeypot activity with interactive command capture</p>
      </div>

      <Tabs defaultValue="logs" className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="logs" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Live Logs
          </TabsTrigger>
          <TabsTrigger value="terminal" className="flex items-center gap-2">
            <Terminal className="h-4 w-4" />
            Interactive Terminal
          </TabsTrigger>
        </TabsList>

        <TabsContent value="terminal" className="space-y-4">
          <HoneypotTerminal onLogEntry={handleNewLogEntry} />
          
          {/* Recent Terminal Logs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-5 w-5 text-cyber-yellow" />
              <h3 className="font-semibold text-foreground">Recent Terminal Captures</h3>
            </div>
            <div className="space-y-2 max-h-[200px] overflow-y-auto">
              <AnimatePresence>
                {logs.slice(0, 5).map((log, index) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-2 rounded bg-muted/50 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {format(new Date(log.timestamp), 'HH:mm:ss')}
                      </span>
                      <span className="font-mono text-cyber-cyan text-xs">{log.sourceIP}</span>
                      <Badge className={cn('text-[10px]', serviceStyles[log.targetedService] || 'bg-slate-500/20 text-slate-400')}>
                        {log.targetedService}
                      </Badge>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground truncate max-w-[200px]">
                      {log.command}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="logs">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-border bg-card"
          >
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 border-b border-border p-4">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by IP, attack type, service, command..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 bg-background"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={riskFilter} onValueChange={setRiskFilter}>
                  <SelectTrigger className="w-[130px] bg-background">
                    <SelectValue placeholder="Risk Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risks</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={serviceFilter} onValueChange={setServiceFilter}>
                  <SelectTrigger className="w-[160px] bg-background">
                    <SelectValue placeholder="Service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Services</SelectItem>
                    {services.map(service => (
                      <SelectItem key={service} value={service}>{service}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={exportLogs} variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Attacker IP</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Attack Type</TableHead>
                    <TableHead>Command / Action</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence>
                    {filteredLogs.slice(0, 25).map((log, index) => (
                      <motion.tr
                        key={log.id}
                        initial={{ opacity: 0, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                        animate={{ opacity: 1, backgroundColor: 'transparent' }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: index * 0.02, duration: 0.5 }}
                        className="group"
                      >
                        <TableCell className="text-sm font-mono">
                          {format(new Date(log.timestamp), 'MMM dd, HH:mm:ss')}
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {search && log.sourceIP.toLowerCase().includes(search.toLowerCase()) ? (
                            <span className="relative">
                              <span className="text-cyber-cyan animate-pulse font-bold px-1 py-0.5 rounded bg-cyber-cyan/20 ring-2 ring-cyber-cyan/50 shadow-[0_0_10px_rgba(6,182,212,0.6)]">
                                {log.sourceIP}
                              </span>
                            </span>
                          ) : (
                            <span className="text-cyber-cyan">{log.sourceIP}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={cn('text-xs', serviceStyles[log.targetedService] || 'bg-slate-500/20 text-slate-400')}>
                            {log.targetedService}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{log.attackType}</TableCell>
                        <TableCell className="text-sm font-mono max-w-[180px] truncate">
                          {log.command}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn('text-xs', riskStyles[log.riskLevel])}>
                            {log.riskLevel}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <LogDetailDialog log={log} />
                          </Dialog>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-border p-4">
              <p className="text-sm text-muted-foreground">
                Showing {Math.min(filteredLogs.length, 25)} of {filteredLogs.length} logs
              </p>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-green"></span>
                </span>
                <span className="text-sm text-cyber-green">Live Updates</span>
              </div>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default LiveLogs;
