import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send, Wifi, Shield, AlertTriangle, RotateCcw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { simulatedResponses, AttackLog } from '@/lib/mockData';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system';
  content: string;
  timestamp: Date;
}

interface LogEntry extends Omit<AttackLog, 'id' | 'timestamp'> {
  id: string;
  timestamp: string;
  command: string;
}

interface HoneypotTerminalProps {
  onLogEntry?: (log: LogEntry) => void;
}

const serviceConfigs = {
  SSH: { port: 22, prompt: 'root@honeypot:~$ ', color: 'text-cyber-purple' },
  FTP: { port: 21, prompt: 'ftp> ', color: 'text-cyber-green' },
  HTTP: { port: 80, prompt: 'http-shell> ', color: 'text-cyber-cyan' },
  Telnet: { port: 23, prompt: 'telnet> ', color: 'text-cyber-orange' },
};

const riskCommands: Record<string, 'Low' | 'Medium' | 'High' | 'Critical'> = {
  'ls': 'Low',
  'pwd': 'Low',
  'whoami': 'Low',
  'id': 'Low',
  'uname': 'Medium',
  'cat': 'High',
  'wget': 'Critical',
  'curl': 'High',
  'nmap': 'Critical',
  'nc': 'Critical',
  'chmod': 'High',
  'rm': 'Critical',
  'python': 'High',
  'perl': 'High',
  'bash': 'Medium',
  'ssh': 'High',
  'hydra': 'Critical',
  'sqlmap': 'Critical',
  'nikto': 'Critical',
  'dirb': 'High',
  'msfconsole': 'Critical',
  'hashcat': 'Critical',
  'john': 'Critical',
};

const generateIP = (): string => {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
};

export function HoneypotTerminal({ onLogEntry }: HoneypotTerminalProps) {
  const [service, setService] = useState<keyof typeof serviceConfigs>('SSH');
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: '0', type: 'system', content: '[ HONEYPOT TERMINAL INITIALIZED ]', timestamp: new Date() },
    { id: '1', type: 'system', content: 'WARNING: All commands are captured and logged', timestamp: new Date() },
    { id: '2', type: 'system', content: `Connected to simulated ${service} service on port ${serviceConfigs[service].port}`, timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [attackerIP] = useState(generateIP());
  const scrollRef = useRef<HTMLDivElement>(null);

  const config = serviceConfigs[service];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const getRiskLevel = (command: string): 'Low' | 'Medium' | 'High' | 'Critical' => {
    const baseCommand = command.split(' ')[0].toLowerCase();
    return riskCommands[baseCommand] || 'Medium';
  };

  const getAttackType = (command: string): string => {
    const cmd = command.toLowerCase();
    if (cmd.includes('nmap') || cmd.includes('scan')) return 'Port Scan';
    if (cmd.includes('wget') || cmd.includes('curl')) return 'Malware Download';
    if (cmd.includes('hydra') || cmd.includes('brute')) return 'Brute Force';
    if (cmd.includes('sqlmap') || cmd.includes('sql')) return 'SQL Injection';
    if (cmd.includes('cat /etc')) return 'Credential Theft';
    if (cmd.includes('chmod') || cmd.includes('rm')) return 'System Tampering';
    if (cmd.includes('nc') || cmd.includes('reverse')) return 'Reverse Shell';
    if (cmd.includes('hashcat') || cmd.includes('john')) return 'Password Cracking';
    return 'Reconnaissance';
  };

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const trimmedInput = input.trim();
    const timestamp = new Date();

    // Add input line
    const inputLine: TerminalLine = {
      id: `${Date.now()}-input`,
      type: 'input',
      content: `${config.prompt}${trimmedInput}`,
      timestamp,
    };

    // Get simulated response
    const baseCommand = trimmedInput.split(' ')[0].toLowerCase();
    let response = simulatedResponses[trimmedInput] || 
                   simulatedResponses[baseCommand] || 
                   simulatedResponses['default'];

    // Add some command-specific responses
    if (trimmedInput.startsWith('cd ')) {
      response = '';
    } else if (trimmedInput === 'clear') {
      setLines([
        { id: `${Date.now()}-clear`, type: 'system', content: '[ TERMINAL CLEARED ]', timestamp: new Date() },
      ]);
      setInput('');
      return;
    }

    const outputLine: TerminalLine = {
      id: `${Date.now()}-output`,
      type: 'output',
      content: response,
      timestamp,
    };

    setLines(prev => [...prev, inputLine, ...(response ? [outputLine] : [])]);

    // Create log entry
    const riskLevel = getRiskLevel(trimmedInput);
    const attackType = getAttackType(trimmedInput);

    const logEntry: LogEntry = {
      id: `ATK-${Date.now()}`,
      timestamp: timestamp.toISOString(),
      sourceIP: attackerIP,
      sourceCountry: 'Unknown',
      targetedService: service,
      command: trimmedInput,
      riskLevel,
      attackType,
      protocol: 'TCP',
      port: config.port,
      sessionDuration: Math.floor(Math.random() * 60),
      loginAttempts: 1,
    };

    onLogEntry?.(logEntry);
    setInput('');
  }, [input, config, service, attackerIP, onLogEntry]);

  const clearTerminal = () => {
    setLines([
      { id: `${Date.now()}-reset`, type: 'system', content: '[ TERMINAL RESET ]', timestamp: new Date() },
      { id: `${Date.now()}-service`, type: 'system', content: `Connected to simulated ${service} service on port ${serviceConfigs[service].port}`, timestamp: new Date() },
    ]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-border bg-card overflow-hidden"
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-700 px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-cyber-cyan" />
            <span className="text-sm font-mono text-slate-300">Honeypot Interactive Terminal</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select value={service} onValueChange={(v) => setService(v as keyof typeof serviceConfigs)}>
            <SelectTrigger className="w-[100px] h-7 text-xs bg-slate-800 border-slate-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SSH">SSH</SelectItem>
              <SelectItem value="FTP">FTP</SelectItem>
              <SelectItem value="HTTP">HTTP</SelectItem>
              <SelectItem value="Telnet">Telnet</SelectItem>
            </SelectContent>
          </Select>
          <Badge className="bg-slate-800 text-slate-300 border-slate-600 text-xs">
            <Wifi className="h-3 w-3 mr-1" />
            Port {config.port}
          </Badge>
          <Button variant="ghost" size="sm" onClick={clearTerminal} className="h-7 px-2">
            <RotateCcw className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Attacker Info Bar */}
      <div className="flex items-center justify-between bg-slate-800/50 border-b border-slate-700 px-4 py-1.5 text-xs">
        <div className="flex items-center gap-4">
          <span className="text-slate-400">Simulated Attacker:</span>
          <span className="font-mono text-cyber-cyan">{attackerIP}</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="h-3 w-3 text-cyber-green" />
          <span className="text-cyber-green">Logging Active</span>
        </div>
      </div>

      {/* Terminal Content */}
      <ScrollArea className="h-[350px] bg-slate-950" ref={scrollRef}>
        <div className="p-4 font-mono text-sm space-y-1">
          {lines.map((line) => (
            <div
              key={line.id}
              className={cn(
                "leading-relaxed",
                line.type === 'system' && "text-amber-400",
                line.type === 'input' && config.color,
                line.type === 'output' && "text-slate-300 whitespace-pre-wrap"
              )}
            >
              {line.type === 'system' && <AlertTriangle className="inline h-3 w-3 mr-2" />}
              {line.content}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 bg-slate-900 border-t border-slate-700 p-3">
        <span className={cn("font-mono text-sm", config.color)}>{config.prompt}</span>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command (e.g., ls, uname -a, wget, nmap...)"
          className="flex-1 bg-transparent border-none focus-visible:ring-0 font-mono text-sm text-slate-200 placeholder:text-slate-500"
          autoFocus
        />
        <Button type="submit" size="sm" className="cyber-glow">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </motion.div>
  );
}
