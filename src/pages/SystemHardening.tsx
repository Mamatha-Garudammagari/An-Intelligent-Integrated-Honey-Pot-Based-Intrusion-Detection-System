import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/hooks/use-toast';
import {
  Shield,
  Server,
  Lock,
  RefreshCw,
  Box,
  Wifi,
  WifiOff,
  Save,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { defaultSystemHardeningConfig } from '@/lib/securityData';

const SystemHardening = () => {
  const [config, setConfig] = useState(defaultSystemHardeningConfig);

  const handleSave = () => {
    toast({
      title: 'System Hardening Updated',
      description: 'Security hardening settings applied.',
    });
  };

  const securityChecks = [
    { name: 'Outbound Internet Blocked', status: config.outboundBlocked, critical: true },
    { name: 'Automatic Patching Enabled', status: config.autoPatching, critical: true },
    { name: 'Running in Container', status: config.containerized, critical: false },
    { name: 'Unnecessary Services Disabled', status: config.unnecessaryServicesDisabled, critical: true },
    { name: 'SSH Root Login Disabled', status: true, critical: true },
    { name: 'Firewall Active', status: true, critical: true },
    { name: 'SELinux/AppArmor Enabled', status: true, critical: false },
    { name: 'File Integrity Monitoring', status: true, critical: false },
  ];

  const passedChecks = securityChecks.filter((c) => c.status).length;
  const criticalPassed = securityChecks.filter((c) => c.critical && c.status).length;
  const criticalTotal = securityChecks.filter((c) => c.critical).length;
  const securityScore = Math.round((passedChecks / securityChecks.length) * 100);

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">System Hardening</h1>
        </div>
        <p className="text-muted-foreground">
          Configure security hardening to limit damage if honeypot is compromised
        </p>
      </div>

      {/* Security Score */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Card className="glass-card">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Security Score</h3>
                <p className="text-sm text-muted-foreground">
                  {passedChecks}/{securityChecks.length} checks passed ({criticalPassed}/{criticalTotal} critical)
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`text-4xl font-bold ${
                    securityScore >= 80
                      ? 'text-cyber-green'
                      : securityScore >= 60
                      ? 'text-cyber-yellow'
                      : 'text-cyber-red'
                  }`}
                >
                  {securityScore}%
                </p>
                <Badge
                  className={
                    securityScore >= 80
                      ? 'bg-cyber-green/20 text-cyber-green'
                      : securityScore >= 60
                      ? 'bg-cyber-yellow/20 text-cyber-yellow'
                      : 'bg-cyber-red/20 text-cyber-red'
                  }
                >
                  {securityScore >= 80 ? 'Excellent' : securityScore >= 60 ? 'Good' : 'Needs Improvement'}
                </Badge>
              </div>
            </div>
            <Progress value={securityScore} className="h-3" />
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Hardening Controls */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-cyber-cyan" />
                <CardTitle>Hardening Controls</CardTitle>
              </div>
              <CardDescription>Core security hardening settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <WifiOff className="h-5 w-5 text-cyber-red" />
                  <div>
                    <p className="font-medium text-foreground">Block Outbound Internet</p>
                    <p className="text-xs text-muted-foreground">
                      Prevent honeypot from reaching external networks
                    </p>
                  </div>
                </div>
                <Switch
                  checked={config.outboundBlocked}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, outboundBlocked: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <RefreshCw className="h-5 w-5 text-cyber-green" />
                  <div>
                    <p className="font-medium text-foreground">Automatic Patching</p>
                    <p className="text-xs text-muted-foreground">
                      Auto-update OS and packages regularly
                    </p>
                  </div>
                </div>
                <Switch
                  checked={config.autoPatching}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, autoPatching: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <Box className="h-5 w-5 text-cyber-purple" />
                  <div>
                    <p className="font-medium text-foreground">Containerized Deployment</p>
                    <p className="text-xs text-muted-foreground">
                      Run honeypot in isolated container/VM
                    </p>
                  </div>
                </div>
                <Switch
                  checked={config.containerized}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, containerized: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <Server className="h-5 w-5 text-cyber-orange" />
                  <div>
                    <p className="font-medium text-foreground">Disable Unnecessary Services</p>
                    <p className="text-xs text-muted-foreground">
                      Only run essential honeypot services
                    </p>
                  </div>
                </div>
                <Switch
                  checked={config.unnecessaryServicesDisabled}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, unnecessaryServicesDisabled: checked })
                  }
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* System Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Server className="h-5 w-5 text-cyber-blue" />
                <CardTitle>System Information</CardTitle>
              </div>
              <CardDescription>Current system status and configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground">Operating System</p>
                  <p className="font-mono text-sm text-foreground">{config.osVersion}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground">Last Patch Date</p>
                  <p className="font-mono text-sm text-foreground">{config.lastPatchDate}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground">Kernel Version</p>
                  <p className="font-mono text-sm text-foreground">5.15.0-91-generic</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground">Uptime</p>
                  <p className="font-mono text-sm text-foreground">15 days 4 hours</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-cyber-green/10 border border-cyber-green/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-cyber-green" />
                  <span className="font-medium text-cyber-green">Container Status: Running</span>
                </div>
                <p className="text-xs text-muted-foreground font-mono">
                  docker://honeypot-cowrie:latest | 256MB RAM | Isolated Network
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Security Checklist */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-cyber-green" />
              <CardTitle>Security Checklist</CardTitle>
            </div>
            <CardDescription>Comprehensive hardening verification</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {securityChecks.map((check, index) => (
                <motion.div
                  key={check.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    check.status
                      ? 'bg-cyber-green/5 border-cyber-green/20'
                      : 'bg-cyber-red/5 border-cyber-red/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {check.status ? (
                      <CheckCircle className="h-5 w-5 text-cyber-green" />
                    ) : (
                      <XCircle className="h-5 w-5 text-cyber-red" />
                    )}
                    <span className="text-sm text-foreground">{check.name}</span>
                  </div>
                  {check.critical && (
                    <Badge
                      variant="outline"
                      className={
                        check.status
                          ? 'border-cyber-green/50 text-cyber-green'
                          : 'border-cyber-red/50 text-cyber-red'
                      }
                    >
                      Critical
                    </Badge>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} className="cyber-glow">
          <Save className="mr-2 h-4 w-4" />
          Save Hardening Configuration
        </Button>
      </div>
    </Layout>
  );
};

export default SystemHardening;
