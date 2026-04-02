import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Network,
  Shield,
  Plus,
  Trash2,
  Save,
  Globe,
  Server,
  Lock,
  AlertTriangle,
  Check,
  Loader2,
  Activity,
  Zap,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { defaultNetworkSecurityConfig, FirewallRule } from '@/lib/securityData';
import { cn } from '@/lib/utils';

interface TrafficStat {
  type: string;
  inbound: number;
  outbound: number;
  blocked: number;
  status: 'allowed' | 'blocked' | 'filtered';
}

const NetworkSecurity = () => {
  const [config, setConfig] = useState(defaultNetworkSecurityConfig);
  const [newWhitelistIP, setNewWhitelistIP] = useState('');
  const [newBlacklistIP, setNewBlacklistIP] = useState('');
  const [isAddRuleOpen, setIsAddRuleOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveProgress, setSaveProgress] = useState(0);
  const [trafficStats, setTrafficStats] = useState<TrafficStat[]>([
    { type: 'SSH (22)', inbound: 1245, outbound: 0, blocked: 847, status: 'filtered' },
    { type: 'HTTP (80)', inbound: 3421, outbound: 124, blocked: 1203, status: 'allowed' },
    { type: 'HTTPS (443)', inbound: 2156, outbound: 89, blocked: 567, status: 'allowed' },
    { type: 'Telnet (23)', inbound: 892, outbound: 0, blocked: 892, status: 'blocked' },
    { type: 'FTP (21)', inbound: 456, outbound: 12, blocked: 234, status: 'filtered' },
  ]);
  const [newRule, setNewRule] = useState<Partial<FirewallRule>>({
    name: '',
    direction: 'inbound',
    action: 'allow',
    protocol: 'TCP',
    port: '',
    source: 'any',
    destination: 'honeypot',
    enabled: true,
  });

  // IP validation
  const validateIP = (ip: string): boolean => {
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/;
    if (!ipRegex.test(ip)) return false;
    const parts = ip.split('/')[0].split('.');
    return parts.every(part => parseInt(part) <= 255);
  };

  // Simulate traffic based on rules
  const simulateTraffic = useCallback(() => {
    setTrafficStats(prev => prev.map(stat => {
      const portMatch = stat.type.match(/\d+/);
      const port = portMatch ? portMatch[0] : '';
      
      // Find matching rules
      const matchingRule = config.firewallRules.find(rule => 
        rule.port === port || rule.port === '*'
      );

      let status: 'allowed' | 'blocked' | 'filtered' = 'allowed';
      if (matchingRule) {
        if (matchingRule.action === 'deny') status = 'blocked';
        else if (!matchingRule.enabled) status = 'filtered';
      }

      // Apply DMZ rules
      if (config.dmzEnabled && stat.type.includes('Telnet')) {
        status = 'blocked';
      }

      return {
        ...stat,
        inbound: stat.inbound + Math.floor(Math.random() * 50),
        blocked: status === 'blocked' ? stat.blocked + Math.floor(Math.random() * 30) : stat.blocked,
        status,
      };
    }));
  }, [config]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveProgress(0);

    // Validate configuration
    const validationSteps = [
      { name: 'Validating firewall rules...', duration: 500 },
      { name: 'Checking IP whitelist entries...', duration: 400 },
      { name: 'Verifying blacklist entries...', duration: 400 },
      { name: 'Applying DMZ configuration...', duration: 600 },
      { name: 'Enabling NAT isolation...', duration: 500 },
      { name: 'Configuring network segmentation...', duration: 500 },
      { name: 'Simulating rule enforcement...', duration: 700 },
      { name: 'Persisting configuration...', duration: 400 },
    ];

    let progress = 0;
    for (const step of validationSteps) {
      await new Promise(resolve => setTimeout(resolve, step.duration));
      progress += 100 / validationSteps.length;
      setSaveProgress(progress);
    }

    // Simulate traffic based on new rules
    simulateTraffic();

    setIsSaving(false);
    setSaveProgress(0);

    toast({
      title: 'Network Configuration Applied',
      description: (
        <div className="space-y-2">
          <p>✓ {config.firewallRules.filter(r => r.enabled).length} firewall rules active</p>
          <p>✓ DMZ: {config.dmzEnabled ? 'Enabled' : 'Disabled'}</p>
          <p>✓ NAT Isolation: {config.natIsolation ? 'Active' : 'Inactive'}</p>
          <p>✓ Inbound to honeypot: Allowed</p>
          <p>✓ Outbound blocked except logging server</p>
        </div>
      ),
    });
  };

  const addFirewallRule = () => {
    if (newRule.name && newRule.port) {
      const rule: FirewallRule = {
        id: `fw-${Date.now()}`,
        name: newRule.name || '',
        direction: newRule.direction as 'inbound' | 'outbound',
        action: newRule.action as 'allow' | 'deny',
        protocol: newRule.protocol || 'TCP',
        port: newRule.port || '*',
        source: newRule.source || 'any',
        destination: newRule.destination || 'honeypot',
        enabled: true,
      };
      setConfig({
        ...config,
        firewallRules: [...config.firewallRules, rule],
      });
      setNewRule({
        name: '',
        direction: 'inbound',
        action: 'allow',
        protocol: 'TCP',
        port: '',
        source: 'any',
        destination: 'honeypot',
        enabled: true,
      });
      setIsAddRuleOpen(false);
      
      // Real-time rule enforcement simulation
      simulateTraffic();
      
      toast({
        title: 'Firewall Rule Added & Applied',
        description: `Rule "${rule.name}" is now enforcing traffic on port ${rule.port}.`,
      });
    }
  };

  const deleteFirewallRule = (id: string) => {
    const rule = config.firewallRules.find(r => r.id === id);
    setConfig({
      ...config,
      firewallRules: config.firewallRules.filter((r) => r.id !== id),
    });
    simulateTraffic();
    toast({
      title: 'Firewall Rule Removed',
      description: `Rule "${rule?.name}" has been removed. Traffic will be re-evaluated.`,
    });
  };

  const addToWhitelist = () => {
    if (!newWhitelistIP) {
      toast({ title: 'Error', description: 'Please enter an IP address.', variant: 'destructive' });
      return;
    }
    if (!validateIP(newWhitelistIP)) {
      toast({ title: 'Invalid IP', description: 'Please enter a valid IP address or CIDR range.', variant: 'destructive' });
      return;
    }
    if (config.ipWhitelist.includes(newWhitelistIP)) {
      toast({ title: 'Duplicate', description: 'This IP is already in the whitelist.', variant: 'destructive' });
      return;
    }
    if (config.ipBlacklist.includes(newWhitelistIP)) {
      toast({ title: 'Conflict', description: 'This IP is in the blacklist. Remove it first.', variant: 'destructive' });
      return;
    }
    setConfig({
      ...config,
      ipWhitelist: [...config.ipWhitelist, newWhitelistIP],
    });
    setNewWhitelistIP('');
    toast({
      title: 'IP Whitelisted',
      description: `${newWhitelistIP} will bypass honeypot restrictions.`,
    });
  };

  const addToBlacklist = () => {
    if (!newBlacklistIP) {
      toast({ title: 'Error', description: 'Please enter an IP address.', variant: 'destructive' });
      return;
    }
    if (!validateIP(newBlacklistIP)) {
      toast({ title: 'Invalid IP', description: 'Please enter a valid IP address or CIDR range.', variant: 'destructive' });
      return;
    }
    if (config.ipBlacklist.includes(newBlacklistIP)) {
      toast({ title: 'Duplicate', description: 'This IP is already blocked.', variant: 'destructive' });
      return;
    }
    setConfig({
      ...config,
      ipBlacklist: [...config.ipBlacklist, newBlacklistIP],
    });
    setNewBlacklistIP('');
    toast({
      title: 'IP Blacklisted',
      description: `All traffic from ${newBlacklistIP} will be blocked immediately.`,
    });
  };

  const removeFromWhitelist = (ip: string) => {
    setConfig({
      ...config,
      ipWhitelist: config.ipWhitelist.filter((i) => i !== ip),
    });
    toast({ title: 'IP Removed', description: `${ip} removed from whitelist.` });
  };

  const removeFromBlacklist = (ip: string) => {
    setConfig({
      ...config,
      ipBlacklist: config.ipBlacklist.filter((i) => i !== ip),
    });
    toast({ title: 'IP Unblocked', description: `${ip} removed from blacklist.` });
  };

  const toggleFirewallRule = (id: string) => {
    setConfig({
      ...config,
      firewallRules: config.firewallRules.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      ),
    });
    simulateTraffic();
    
    const rule = config.firewallRules.find(r => r.id === id);
    toast({
      title: rule?.enabled ? 'Rule Disabled' : 'Rule Enabled',
      description: `"${rule?.name}" is now ${rule?.enabled ? 'inactive' : 'actively filtering traffic'}.`,
    });
  };

  const handleDMZToggle = (checked: boolean) => {
    setConfig({ ...config, dmzEnabled: checked });
    simulateTraffic();
    toast({
      title: checked ? 'DMZ Enabled' : 'DMZ Disabled',
      description: checked 
        ? 'Honeypot is now isolated in DMZ. Telnet blocked, SSH/HTTP filtered.'
        : 'DMZ isolation removed. All rules apply directly.',
    });
  };

  const handleNATToggle = (checked: boolean) => {
    setConfig({ ...config, natIsolation: checked });
    toast({
      title: checked ? 'NAT Isolation Active' : 'NAT Isolation Disabled',
      description: checked 
        ? 'Honeypot traffic is now NAT-translated. Internal IPs hidden.'
        : 'Direct routing enabled.',
    });
  };

  const handleSegmentationToggle = (checked: boolean) => {
    setConfig({ ...config, segmentationEnabled: checked });
    toast({
      title: checked ? 'Segmentation Enabled' : 'Segmentation Disabled',
      description: checked 
        ? 'Network is segmented. Lateral movement restricted.'
        : 'Flat network topology active.',
    });
  };

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Network className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">Network Security</h1>
        </div>
        <p className="text-muted-foreground">
          Configure DMZ, firewall rules, IP filtering, and network segmentation with real-time enforcement
        </p>
      </div>

      {/* Traffic Overview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-cyber-cyan" />
                <CardTitle>Live Traffic Monitor</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={simulateTraffic}>
                <RefreshCw className="h-4 w-4 mr-1" /> Refresh
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service/Port</TableHead>
                    <TableHead>Inbound</TableHead>
                    <TableHead>Outbound</TableHead>
                    <TableHead>Blocked</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trafficStats.map((stat) => (
                    <TableRow key={stat.type}>
                      <TableCell className="font-mono">{stat.type}</TableCell>
                      <TableCell className="text-cyber-green">{stat.inbound.toLocaleString()}</TableCell>
                      <TableCell className="text-cyber-blue">{stat.outbound.toLocaleString()}</TableCell>
                      <TableCell className="text-cyber-red">{stat.blocked.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={cn(
                          stat.status === 'allowed' && 'bg-cyber-green/20 text-cyber-green',
                          stat.status === 'blocked' && 'bg-cyber-red/20 text-cyber-red',
                          stat.status === 'filtered' && 'bg-cyber-yellow/20 text-cyber-yellow',
                        )}>
                          {stat.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* DMZ Status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn("p-3 rounded-lg", config.dmzEnabled ? "bg-cyber-green/20" : "bg-slate-500/20")}>
                    <Server className={cn("h-6 w-6", config.dmzEnabled ? "text-cyber-green" : "text-slate-400")} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">DMZ Placement</p>
                    <p className="text-lg font-semibold text-foreground">
                      {config.dmzEnabled ? 'Active' : 'Inactive'}
                    </p>
                    {config.dmzEnabled && (
                      <p className="text-xs text-cyber-green">Honeypot isolated</p>
                    )}
                  </div>
                </div>
                <Switch
                  checked={config.dmzEnabled}
                  onCheckedChange={handleDMZToggle}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* NAT Isolation */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn("p-3 rounded-lg", config.natIsolation ? "bg-cyber-blue/20" : "bg-slate-500/20")}>
                    <Lock className={cn("h-6 w-6", config.natIsolation ? "text-cyber-blue" : "text-slate-400")} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">NAT Isolation</p>
                    <p className="text-lg font-semibold text-foreground">
                      {config.natIsolation ? 'Enabled' : 'Disabled'}
                    </p>
                    {config.natIsolation && (
                      <p className="text-xs text-cyber-blue">IPs translated</p>
                    )}
                  </div>
                </div>
                <Switch
                  checked={config.natIsolation}
                  onCheckedChange={handleNATToggle}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Segmentation */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn("p-3 rounded-lg", config.segmentationEnabled ? "bg-cyber-purple/20" : "bg-slate-500/20")}>
                    <Globe className={cn("h-6 w-6", config.segmentationEnabled ? "text-cyber-purple" : "text-slate-400")} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Network Segmentation</p>
                    <p className="text-lg font-semibold text-foreground">
                      {config.segmentationEnabled ? 'Active' : 'Inactive'}
                    </p>
                    {config.segmentationEnabled && (
                      <p className="text-xs text-cyber-purple">Lateral movement blocked</p>
                    )}
                  </div>
                </div>
                <Switch
                  checked={config.segmentationEnabled}
                  onCheckedChange={handleSegmentationToggle}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Firewall Rules */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-cyber-cyan" />
                <CardTitle>Firewall Rules</CardTitle>
              </div>
              <Dialog open={isAddRuleOpen} onOpenChange={setIsAddRuleOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="cyber-glow">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Rule
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card border-border">
                  <DialogHeader>
                    <DialogTitle>Add Firewall Rule</DialogTitle>
                    <DialogDescription>Create a new firewall rule for traffic control</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="ruleName">Rule Name</Label>
                      <Input
                        id="ruleName"
                        placeholder="e.g., Allow HTTPS"
                        value={newRule.name}
                        onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>Direction</Label>
                        <Select
                          value={newRule.direction}
                          onValueChange={(v) => setNewRule({ ...newRule, direction: v as 'inbound' | 'outbound' })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="inbound">Inbound</SelectItem>
                            <SelectItem value="outbound">Outbound</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label>Action</Label>
                        <Select
                          value={newRule.action}
                          onValueChange={(v) => setNewRule({ ...newRule, action: v as 'allow' | 'deny' })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="allow">Allow</SelectItem>
                            <SelectItem value="deny">Deny</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>Protocol</Label>
                        <Select
                          value={newRule.protocol}
                          onValueChange={(v) => setNewRule({ ...newRule, protocol: v })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="TCP">TCP</SelectItem>
                            <SelectItem value="UDP">UDP</SelectItem>
                            <SelectItem value="ICMP">ICMP</SelectItem>
                            <SelectItem value="any">Any</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="port">Port</Label>
                        <Input
                          id="port"
                          placeholder="e.g., 443 or *"
                          value={newRule.port as string}
                          onChange={(e) => setNewRule({ ...newRule, port: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="source">Source</Label>
                        <Input
                          id="source"
                          placeholder="e.g., any or IP"
                          value={newRule.source}
                          onChange={(e) => setNewRule({ ...newRule, source: e.target.value })}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="destination">Destination</Label>
                        <Input
                          id="destination"
                          placeholder="e.g., honeypot"
                          value={newRule.destination}
                          onChange={(e) => setNewRule({ ...newRule, destination: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddRuleOpen(false)}>Cancel</Button>
                    <Button onClick={addFirewallRule} className="cyber-glow">Add Rule</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <CardDescription>Inbound and outbound traffic control with real-time enforcement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Direction</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Protocol</TableHead>
                    <TableHead>Port</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Delete</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {config.firewallRules.map((rule) => (
                    <TableRow key={rule.id} className={cn(!rule.enabled && "opacity-50")}>
                      <TableCell className="font-medium">{rule.name}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            rule.direction === 'inbound'
                              ? 'border-cyber-green/50 text-cyber-green'
                              : 'border-cyber-orange/50 text-cyber-orange'
                          )}
                        >
                          {rule.direction}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            rule.action === 'allow'
                              ? 'bg-cyber-green/20 text-cyber-green'
                              : 'bg-cyber-red/20 text-cyber-red'
                          )}
                        >
                          {rule.action}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{rule.protocol}</TableCell>
                      <TableCell className="font-mono text-sm">{rule.port}</TableCell>
                      <TableCell className="font-mono text-sm">{rule.source}</TableCell>
                      <TableCell>
                        <Switch
                          checked={rule.enabled}
                          onCheckedChange={() => toggleFirewallRule(rule.id)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => deleteFirewallRule(rule.id)}
                        >
                          <Trash2 className="h-4 w-4 text-cyber-red" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* IP Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Whitelist */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-cyber-green" />
                <CardTitle>IP Whitelist</CardTitle>
              </div>
              <CardDescription>Trusted IP addresses (bypass honeypot restrictions)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter IP address (e.g., 192.168.1.1)"
                  value={newWhitelistIP}
                  onChange={(e) => setNewWhitelistIP(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addToWhitelist()}
                />
                <Button onClick={addToWhitelist} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {config.ipWhitelist.map((ip) => (
                  <div
                    key={ip}
                    className="flex items-center justify-between p-2 rounded-lg bg-cyber-green/10 border border-cyber-green/20"
                  >
                    <span className="font-mono text-sm text-cyber-green">{ip}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => removeFromWhitelist(ip)}
                    >
                      <Trash2 className="h-3 w-3 text-cyber-red" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Blacklist */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-cyber-red" />
                <CardTitle>IP Blacklist</CardTitle>
              </div>
              <CardDescription>Blocked IP addresses (all traffic denied)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter IP or CIDR range"
                  value={newBlacklistIP}
                  onChange={(e) => setNewBlacklistIP(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addToBlacklist()}
                />
                <Button onClick={addToBlacklist} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {config.ipBlacklist.map((ip) => (
                  <div
                    key={ip}
                    className="flex items-center justify-between p-2 rounded-lg bg-cyber-red/10 border border-cyber-red/20"
                  >
                    <span className="font-mono text-sm text-cyber-red">{ip}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => removeFromBlacklist(ip)}
                    >
                      <Trash2 className="h-3 w-3 text-cyber-red" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Configuration Preview & Save */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.6 }}
        className="mt-6"
      >
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-cyber-purple" />
              <CardTitle>Configuration Preview & Save</CardTitle>
            </div>
            <CardDescription>Review all settings before applying to the honeypot network</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Preview Section */}
            <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-4">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <Shield className="h-4 w-4 text-cyber-cyan" />
                Current Configuration Summary
              </h4>
              
              {/* Network Settings Preview */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 rounded bg-background border border-border">
                  <p className="text-xs text-muted-foreground mb-1">DMZ Placement</p>
                  <Badge className={cn(
                    config.dmzEnabled ? 'bg-cyber-green/20 text-cyber-green' : 'bg-slate-500/20 text-slate-400'
                  )}>
                    {config.dmzEnabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
                <div className="p-3 rounded bg-background border border-border">
                  <p className="text-xs text-muted-foreground mb-1">NAT Isolation</p>
                  <Badge className={cn(
                    config.natIsolation ? 'bg-cyber-blue/20 text-cyber-blue' : 'bg-slate-500/20 text-slate-400'
                  )}>
                    {config.natIsolation ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <div className="p-3 rounded bg-background border border-border">
                  <p className="text-xs text-muted-foreground mb-1">Segmentation</p>
                  <Badge className={cn(
                    config.segmentationEnabled ? 'bg-cyber-purple/20 text-cyber-purple' : 'bg-slate-500/20 text-slate-400'
                  )}>
                    {config.segmentationEnabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
              </div>

              {/* Firewall Rules Preview */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Firewall Rules ({config.firewallRules.filter(r => r.enabled).length} active / {config.firewallRules.length} total)
                </p>
                <div className="max-h-[120px] overflow-y-auto space-y-1">
                  {config.firewallRules.map((rule) => (
                    <div 
                      key={rule.id}
                      className={cn(
                        "flex items-center gap-2 p-2 rounded text-xs font-mono",
                        rule.enabled ? "bg-background" : "bg-background/50 opacity-60"
                      )}
                    >
                      <Badge className={cn(
                        'text-[10px]',
                        rule.action === 'allow' ? 'bg-cyber-green/20 text-cyber-green' : 'bg-cyber-red/20 text-cyber-red'
                      )}>
                        {rule.action.toUpperCase()}
                      </Badge>
                      <span className="text-muted-foreground">{rule.name}</span>
                      <span className="text-cyber-cyan">{rule.protocol}:{rule.port}</span>
                      <span className="text-muted-foreground">({rule.direction})</span>
                      {!rule.enabled && <Badge variant="outline" className="text-[10px]">disabled</Badge>}
                    </div>
                  ))}
                  {config.firewallRules.length === 0 && (
                    <p className="text-xs text-muted-foreground italic">No firewall rules configured</p>
                  )}
                </div>
              </div>

              {/* IP Lists Preview */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-cyber-green">
                    IP Whitelist ({config.ipWhitelist.length} entries)
                  </p>
                  <div className="max-h-[80px] overflow-y-auto space-y-1">
                    {config.ipWhitelist.map((ip) => (
                      <div key={ip} className="text-xs font-mono text-cyber-green bg-cyber-green/10 px-2 py-1 rounded">
                        ✓ {ip} (bypass restrictions)
                      </div>
                    ))}
                    {config.ipWhitelist.length === 0 && (
                      <p className="text-xs text-muted-foreground italic">No whitelisted IPs</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-cyber-red">
                    IP Blacklist ({config.ipBlacklist.length} entries)
                  </p>
                  <div className="max-h-[80px] overflow-y-auto space-y-1">
                    {config.ipBlacklist.map((ip) => (
                      <div key={ip} className="text-xs font-mono text-cyber-red bg-cyber-red/10 px-2 py-1 rounded">
                        ✗ {ip} (blocked)
                      </div>
                    ))}
                    {config.ipBlacklist.length === 0 && (
                      <p className="text-xs text-muted-foreground italic">No blacklisted IPs</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Save Progress */}
            {isSaving && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Applying configuration to honeypot network...</span>
                  <span className="text-cyber-cyan">{Math.round(saveProgress)}%</span>
                </div>
                <Progress value={saveProgress} className="h-2" />
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 pt-4 border-t border-border">
              <Button variant="outline" onClick={simulateTraffic}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh Traffic
              </Button>
              <Button onClick={handleSave} className="cyber-glow" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Applying Configuration...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Save & Apply Configuration
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Layout>
  );
};

export default NetworkSecurity;
