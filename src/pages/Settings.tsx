import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import {
  Settings as SettingsIcon,
  Shield,
  Bell,
  Database,
  Cpu,
  Network,
  Save,
  RefreshCw,
  Terminal,
  Clock,
  Activity,
  RotateCcw,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from 'lucide-react';

const HONEYPOT_SETTINGS_KEY = 'honeypot_config_settings';
const HONEYPOT_SAVED_CONFIG_KEY = 'honeypot_saved_config_snapshot';

interface HoneypotConfig {
  enabled: boolean;
  port: number;
  maxConnections: number;
  logLevel: string;
}

interface CowrieStatus {
  status: 'running' | 'stopped';
  version: string;
  activeSessions: number;
  lastRestart: string;
  uptime: string;
  sessionsToday: number;
}

interface SavedConfigSnapshot {
  honeypotSettings: HoneypotConfig;
  alertSettings: AlertConfig;
  mlSettings: MLConfig;
  savedAt: string;
  cowrieStatus: CowrieStatus;
}

interface AlertConfig {
  emailAlerts: boolean;
  slackAlerts: boolean;
  criticalOnly: boolean;
  threshold: number;
}

interface MLConfig {
  autoRetrain: boolean;
  retrainInterval: number;
  minSamples: number;
  confidenceThreshold: number;
}

const Settings = () => {
  const [honeypotSettings, setHoneypotSettings] = useState<HoneypotConfig>({
    enabled: true,
    port: 2222,
    maxConnections: 100,
    logLevel: 'INFO',
  });

  const [portError, setPortError] = useState<string | null>(null);
  const [maxConnError, setMaxConnError] = useState<string | null>(null);

  const [alertSettings, setAlertSettings] = useState<AlertConfig>({
    emailAlerts: true,
    slackAlerts: false,
    criticalOnly: false,
    threshold: 50,
  });

  const [mlSettings, setMlSettings] = useState<MLConfig>({
    autoRetrain: true,
    retrainInterval: 24,
    minSamples: 1000,
    confidenceThreshold: 0.85,
  });

  const [cowrieStatus, setCowrieStatus] = useState<CowrieStatus>({
    status: 'running',
    version: 'cowrie 2.5.0',
    activeSessions: 14,
    lastRestart: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    uptime: '72h 15m',
    sessionsToday: 1247,
  });

  const [savedConfig, setSavedConfig] = useState<SavedConfigSnapshot | null>(null);

  // Load settings from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(HONEYPOT_SETTINGS_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.honeypotSettings) setHoneypotSettings(parsed.honeypotSettings);
        if (parsed.alertSettings) setAlertSettings(parsed.alertSettings);
        if (parsed.mlSettings) setMlSettings(parsed.mlSettings);
      } catch {}
    }
    const savedSnap = localStorage.getItem(HONEYPOT_SAVED_CONFIG_KEY);
    if (savedSnap) {
      try { setSavedConfig(JSON.parse(savedSnap)); } catch {}
    }
  }, []);

  // Sync cowrie status with honeypot enabled state
  useEffect(() => {
    setCowrieStatus(prev => ({
      ...prev,
      status: honeypotSettings.enabled ? 'running' : 'stopped',
    }));
  }, [honeypotSettings.enabled]);

  // Simulate live session count
  useEffect(() => {
    if (!honeypotSettings.enabled) {
      setCowrieStatus(prev => ({ ...prev, activeSessions: 0 }));
      return;
    }
    const interval = setInterval(() => {
      setCowrieStatus(prev => {
        const maxConn = honeypotSettings.maxConnections;
        const delta = Math.floor(Math.random() * 5) - 2;
        const newSessions = Math.max(0, Math.min(maxConn, prev.activeSessions + delta));
        return {
          ...prev,
          activeSessions: newSessions,
          sessionsToday: prev.sessionsToday + (delta > 0 ? delta : 0),
        };
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [honeypotSettings.enabled, honeypotSettings.maxConnections]);

  // Port validation
  const handlePortChange = (value: string) => {
    const port = parseInt(value);
    if (isNaN(port)) {
      setHoneypotSettings(prev => ({ ...prev, port: 0 }));
      setPortError('Port must be a number');
      return;
    }
    setHoneypotSettings(prev => ({ ...prev, port }));
    if (port < 1 || port > 65535) {
      setPortError('Port must be between 1 and 65535');
    } else {
      setPortError(null);
    }
  };

  // Max connections validation
  const handleMaxConnChange = (value: string) => {
    const maxConn = parseInt(value);
    if (isNaN(maxConn)) {
      setHoneypotSettings(prev => ({ ...prev, maxConnections: 0 }));
      setMaxConnError('Must be a number');
      return;
    }
    setHoneypotSettings(prev => ({ ...prev, maxConnections: maxConn }));
    if (maxConn < 1 || maxConn > 10000) {
      setMaxConnError('Must be between 1 and 10,000');
    } else {
      setMaxConnError(null);
    }
  };

  const handleSave = () => {
    if (portError || maxConnError) {
      toast({ title: 'Validation Error', description: 'Fix errors before saving.', variant: 'destructive' });
      return;
    }

    const snapshot: SavedConfigSnapshot = {
      honeypotSettings,
      alertSettings,
      mlSettings,
      savedAt: new Date().toISOString(),
      cowrieStatus,
    };

    localStorage.setItem(HONEYPOT_SETTINGS_KEY, JSON.stringify({
      honeypotSettings,
      alertSettings,
      mlSettings,
    }));
    localStorage.setItem(HONEYPOT_SAVED_CONFIG_KEY, JSON.stringify(snapshot));
    setSavedConfig(snapshot);

    toast({
      title: 'Honeypot configuration saved successfully',
      description: 'All settings persisted. Changes applied across dashboard, logs, and alerts.',
    });
  };

  const handleLoadSaved = () => {
    if (!savedConfig) return;
    setHoneypotSettings(savedConfig.honeypotSettings);
    setAlertSettings(savedConfig.alertSettings);
    setMlSettings(savedConfig.mlSettings);
    setPortError(null);
    setMaxConnError(null);
    toast({ title: 'Saved configuration loaded', description: 'Settings restored from last saved snapshot.' });
  };

  const handleRetrainNow = () => {
    toast({
      title: 'Retraining Started',
      description: 'ML model retraining has been initiated. This may take a few minutes.',
    });
  };

  const handleViewTrainingData = () => {
    toast({
      title: 'Training Data',
      description: `Current dataset contains ${mlSettings.minSamples.toLocaleString()}+ samples for model training.`,
    });
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Configure honeypot and detection system parameters</p>
      </div>

      <Tabs defaultValue="honeypot" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="honeypot" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Honeypot
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Alerts
          </TabsTrigger>
          <TabsTrigger value="ml" className="flex items-center gap-2">
            <Cpu className="h-4 w-4" />
            ML Model
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <SettingsIcon className="h-4 w-4" />
            System
          </TabsTrigger>
        </TabsList>

        {/* Honeypot Settings */}
        <TabsContent value="honeypot">
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <CardTitle>Honeypot Configuration</CardTitle>
                    </div>
                    <Badge className={honeypotSettings.enabled
                      ? 'bg-cyber-green/20 text-cyber-green'
                      : 'bg-cyber-red/20 text-cyber-red'
                    }>
                      {honeypotSettings.enabled ? '● Active' : '○ Disabled'}
                    </Badge>
                  </div>
                  <CardDescription>Configure Cowrie SSH honeypot settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Enable toggle */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        {honeypotSettings.enabled
                          ? <CheckCircle className="h-4 w-4 text-cyber-green" />
                          : <XCircle className="h-4 w-4 text-cyber-red" />
                        }
                        Enable Honeypot
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        {honeypotSettings.enabled
                          ? 'Honeypot is accepting connections on configured port'
                          : 'Honeypot listener is stopped — no connections accepted'}
                      </p>
                    </div>
                    <Switch
                      checked={honeypotSettings.enabled}
                      onCheckedChange={(checked) => {
                        setHoneypotSettings(prev => ({ ...prev, enabled: checked }));
                        if (checked) {
                          setCowrieStatus(prev => ({
                            ...prev,
                            status: 'running',
                            lastRestart: new Date().toISOString(),
                          }));
                        }
                      }}
                    />
                  </div>

                  <Separator />

                  {/* Port & Max Connections */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="port">SSH Port</Label>
                      <Input
                        id="port"
                        type="number"
                        value={honeypotSettings.port}
                        onChange={(e) => handlePortChange(e.target.value)}
                        className={portError ? 'border-destructive' : ''}
                      />
                      {portError ? (
                        <p className="text-xs text-destructive flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />{portError}
                        </p>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          Port number for SSH honeypot (1–65535, default: 2222)
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maxConn">Max Connections</Label>
                      <Input
                        id="maxConn"
                        type="number"
                        value={honeypotSettings.maxConnections}
                        onChange={(e) => handleMaxConnChange(e.target.value)}
                        className={maxConnError ? 'border-destructive' : ''}
                      />
                      {maxConnError ? (
                        <p className="text-xs text-destructive flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />{maxConnError}
                        </p>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          Maximum concurrent attacker sessions (1–10,000)
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Cowrie Status Panel */}
                  <div className={`rounded-lg border p-4 ${
                    cowrieStatus.status === 'running'
                      ? 'bg-cyber-green/5 border-cyber-green/30'
                      : 'bg-cyber-red/5 border-cyber-red/30'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-primary" />
                        <span className="text-sm font-semibold text-foreground">Cowrie Status</span>
                      </div>
                      <Badge className={cowrieStatus.status === 'running'
                        ? 'bg-cyber-green/20 text-cyber-green'
                        : 'bg-cyber-red/20 text-cyber-red'
                      }>
                        {cowrieStatus.status === 'running' ? '● Running' : '○ Stopped'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Version</p>
                        <p className="text-sm font-mono text-foreground">{cowrieStatus.version}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Active Sessions</p>
                        <p className="text-sm font-mono text-foreground flex items-center gap-1">
                          <Activity className="h-3 w-3 text-cyber-cyan" />
                          {cowrieStatus.activeSessions}
                          <span className="text-xs text-muted-foreground">/ {honeypotSettings.maxConnections}</span>
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Sessions Today</p>
                        <p className="text-sm font-mono text-foreground">{cowrieStatus.sessionsToday.toLocaleString()}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Last Restart</p>
                        <p className="text-sm font-mono text-foreground">
                          {format(new Date(cowrieStatus.lastRestart), 'MMM dd, HH:mm')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Save button */}
                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="cyber-glow" disabled={!!portError || !!maxConnError}>
                      <Save className="mr-2 h-4 w-4" />
                      Save Honeypot Configuration
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Saved Configuration Preview */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-cyber-cyan" />
                      <CardTitle>Saved Configuration</CardTitle>
                    </div>
                    {savedConfig && (
                      <Button variant="outline" size="sm" onClick={handleLoadSaved}>
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Load Saved Settings
                      </Button>
                    )}
                  </div>
                  <CardDescription>Last persisted honeypot configuration snapshot</CardDescription>
                </CardHeader>
                <CardContent>
                  {savedConfig ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="rounded-lg bg-muted/50 p-3 text-center">
                          <p className="text-xs text-muted-foreground mb-1">Honeypot</p>
                          <Badge className={savedConfig.honeypotSettings.enabled
                            ? 'bg-cyber-green/20 text-cyber-green'
                            : 'bg-cyber-red/20 text-cyber-red'
                          }>
                            {savedConfig.honeypotSettings.enabled ? 'Enabled' : 'Disabled'}
                          </Badge>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-3 text-center">
                          <p className="text-xs text-muted-foreground mb-1">SSH Port</p>
                          <p className="text-sm font-mono font-semibold text-foreground">{savedConfig.honeypotSettings.port}</p>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-3 text-center">
                          <p className="text-xs text-muted-foreground mb-1">Max Connections</p>
                          <p className="text-sm font-mono font-semibold text-foreground">{savedConfig.honeypotSettings.maxConnections}</p>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-3 text-center">
                          <p className="text-xs text-muted-foreground mb-1">Cowrie</p>
                          <Badge className={savedConfig.cowrieStatus.status === 'running'
                            ? 'bg-cyber-green/20 text-cyber-green'
                            : 'bg-cyber-red/20 text-cyber-red'
                          }>
                            {savedConfig.cowrieStatus.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
                        <Clock className="h-3 w-3" />
                        <span>Last saved: {format(new Date(savedConfig.savedAt), 'MMM dd, yyyy HH:mm:ss')}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No saved configuration yet. Save your settings above to create a snapshot.</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        {/* Alert Settings */}
        <TabsContent value="alerts">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <CardTitle>Alert Configuration</CardTitle>
                </div>
                <CardDescription>Configure notification and alert settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive alerts via email
                    </p>
                  </div>
                  <Switch
                    checked={alertSettings.emailAlerts}
                    onCheckedChange={(checked) =>
                      setAlertSettings({ ...alertSettings, emailAlerts: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Slack Integration</Label>
                    <p className="text-sm text-muted-foreground">
                      Send alerts to Slack channel
                    </p>
                  </div>
                  <Switch
                    checked={alertSettings.slackAlerts}
                    onCheckedChange={(checked) =>
                      setAlertSettings({ ...alertSettings, slackAlerts: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Critical Alerts Only</Label>
                    <p className="text-sm text-muted-foreground">
                      Only notify for critical severity attacks
                    </p>
                  </div>
                  <Switch
                    checked={alertSettings.criticalOnly}
                    onCheckedChange={(checked) =>
                      setAlertSettings({ ...alertSettings, criticalOnly: checked })
                    }
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="threshold">Alert Threshold</Label>
                  <Input
                    id="threshold"
                    type="number"
                    value={alertSettings.threshold}
                    onChange={(e) =>
                      setAlertSettings({ ...alertSettings, threshold: parseInt(e.target.value) })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Minimum attacks per hour to trigger alert
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* ML Settings */}
        <TabsContent value="ml">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-primary" />
                  <CardTitle>Machine Learning Model</CardTitle>
                </div>
                <CardDescription>Configure ML detection parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-Retrain Model</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically retrain with new data
                    </p>
                  </div>
                  <Switch
                    checked={mlSettings.autoRetrain}
                    onCheckedChange={(checked) =>
                      setMlSettings({ ...mlSettings, autoRetrain: checked })
                    }
                  />
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="retrainInterval">Retrain Interval (hours)</Label>
                    <Input
                      id="retrainInterval"
                      type="number"
                      value={mlSettings.retrainInterval}
                      onChange={(e) =>
                        setMlSettings({
                          ...mlSettings,
                          retrainInterval: parseInt(e.target.value),
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="minSamples">Minimum Training Samples</Label>
                    <Input
                      id="minSamples"
                      type="number"
                      value={mlSettings.minSamples}
                      onChange={(e) =>
                        setMlSettings({ ...mlSettings, minSamples: parseInt(e.target.value) })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confidence">Confidence Threshold</Label>
                  <Input
                    id="confidence"
                    type="number"
                    step="0.01"
                    value={mlSettings.confidenceThreshold}
                    onChange={(e) =>
                      setMlSettings({
                        ...mlSettings,
                        confidenceThreshold: parseFloat(e.target.value),
                      })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Minimum confidence score to classify as attack (0.0 - 1.0)
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" onClick={handleRetrainNow}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Retrain Now
                  </Button>
                  <Button variant="outline" onClick={handleViewTrainingData}>
                    <Database className="mr-2 h-4 w-4" />
                    View Training Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Network className="h-5 w-5 text-primary" />
                  <CardTitle>System Information</CardTitle>
                </div>
                <CardDescription>System status and configuration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                    <h4 className="font-medium text-foreground">Environment</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">OS</span>
                        <span className="font-mono text-foreground">Ubuntu 22.04 LTS</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Python</span>
                        <span className="font-mono text-foreground">3.10.6</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Scikit-learn</span>
                        <span className="font-mono text-foreground">1.3.0</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                    <h4 className="font-medium text-foreground">Resources</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">CPU Usage</span>
                        <span className="font-mono text-foreground">24%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Memory</span>
                        <span className="font-mono text-foreground">3.2 GB / 8 GB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Disk</span>
                        <span className="font-mono text-foreground">45 GB / 100 GB</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-cyber-green/30 bg-cyber-green/5 p-4">
                  <div className="flex items-center gap-2 text-cyber-green">
                    <Shield className="h-5 w-5" />
                    <span className="font-medium">System Status: Healthy</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    All services are running normally. Last health check: 2 minutes ago.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Global Save Button */}
      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} className="cyber-glow" disabled={!!portError || !!maxConnError}>
          <Save className="mr-2 h-4 w-4" />
          Save All Settings
        </Button>
      </div>
    </Layout>
  );
};

export default Settings;
