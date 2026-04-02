import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Bell,
  Mail,
  MessageSquare,
  Webhook,
  Send,
  Shield,
  Save,
  Plus,
  Trash2,
  TestTube,
  AlertTriangle,
  AlertCircle,
  Info,
} from 'lucide-react';
import { defaultAlertConfig } from '@/lib/securityData';

const AlertsNotifications = () => {
  const [config, setConfig] = useState(defaultAlertConfig);
  const [newRecipient, setNewRecipient] = useState('');

  const handleSave = () => {
    toast({
      title: 'Alert Configuration Updated',
      description: 'Notification settings saved successfully.',
    });
  };

  const handleTestAlert = (type: string) => {
    toast({
      title: `Test ${type} Alert Sent`,
      description: `A test notification has been sent via ${type}.`,
    });
  };

  const addRecipient = () => {
    if (newRecipient && !config.alertRecipients.includes(newRecipient)) {
      setConfig({
        ...config,
        alertRecipients: [...config.alertRecipients, newRecipient],
      });
      setNewRecipient('');
    }
  };

  const removeRecipient = (email: string) => {
    setConfig({
      ...config,
      alertRecipients: config.alertRecipients.filter((r) => r !== email),
    });
  };

  const severityConfig = {
    low: { icon: Info, color: 'text-cyber-blue', bg: 'bg-cyber-blue/20' },
    medium: { icon: AlertCircle, color: 'text-cyber-yellow', bg: 'bg-cyber-yellow/20' },
    high: { icon: AlertTriangle, color: 'text-cyber-orange', bg: 'bg-cyber-orange/20' },
    critical: { icon: AlertTriangle, color: 'text-cyber-red', bg: 'bg-cyber-red/20' },
  };

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Bell className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">Alerts & Notifications</h1>
        </div>
        <p className="text-muted-foreground">
          Configure real-time alerts, notification channels, and SIEM integration
        </p>
      </div>

      {/* Notification Channels */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Send className="h-5 w-5 text-cyber-cyan" />
              <CardTitle>Notification Channels</CardTitle>
            </div>
            <CardDescription>Enable and configure alert delivery methods</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Email */}
              <div className="p-4 rounded-lg border border-border bg-muted/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-cyber-cyan" />
                    <span className="font-medium">Email</span>
                  </div>
                  <Switch
                    checked={config.emailEnabled}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, emailEnabled: checked })
                    }
                  />
                </div>
                <Badge
                  className={
                    config.emailEnabled
                      ? 'bg-cyber-green/20 text-cyber-green'
                      : 'bg-muted text-muted-foreground'
                  }
                >
                  {config.emailEnabled ? 'Active' : 'Disabled'}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3"
                  disabled={!config.emailEnabled}
                  onClick={() => handleTestAlert('Email')}
                >
                  <TestTube className="h-3 w-3 mr-1" />
                  Test
                </Button>
              </div>

              {/* Slack */}
              <div className="p-4 rounded-lg border border-border bg-muted/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-cyber-purple" />
                    <span className="font-medium">Slack</span>
                  </div>
                  <Switch
                    checked={config.slackEnabled}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, slackEnabled: checked })
                    }
                  />
                </div>
                <Badge
                  className={
                    config.slackEnabled
                      ? 'bg-cyber-green/20 text-cyber-green'
                      : 'bg-muted text-muted-foreground'
                  }
                >
                  {config.slackEnabled ? 'Active' : 'Disabled'}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3"
                  disabled={!config.slackEnabled}
                  onClick={() => handleTestAlert('Slack')}
                >
                  <TestTube className="h-3 w-3 mr-1" />
                  Test
                </Button>
              </div>

              {/* Telegram */}
              <div className="p-4 rounded-lg border border-border bg-muted/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Send className="h-5 w-5 text-cyber-blue" />
                    <span className="font-medium">Telegram</span>
                  </div>
                  <Switch
                    checked={config.telegramEnabled}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, telegramEnabled: checked })
                    }
                  />
                </div>
                <Badge
                  className={
                    config.telegramEnabled
                      ? 'bg-cyber-green/20 text-cyber-green'
                      : 'bg-muted text-muted-foreground'
                  }
                >
                  {config.telegramEnabled ? 'Active' : 'Disabled'}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3"
                  disabled={!config.telegramEnabled}
                  onClick={() => handleTestAlert('Telegram')}
                >
                  <TestTube className="h-3 w-3 mr-1" />
                  Test
                </Button>
              </div>

              {/* Webhook */}
              <div className="p-4 rounded-lg border border-border bg-muted/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Webhook className="h-5 w-5 text-cyber-orange" />
                    <span className="font-medium">Webhook</span>
                  </div>
                  <Switch
                    checked={config.webhookEnabled}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, webhookEnabled: checked })
                    }
                  />
                </div>
                <Badge
                  className={
                    config.webhookEnabled
                      ? 'bg-cyber-green/20 text-cyber-green'
                      : 'bg-muted text-muted-foreground'
                  }
                >
                  {config.webhookEnabled ? 'Active' : 'Disabled'}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3"
                  disabled={!config.webhookEnabled}
                  onClick={() => handleTestAlert('Webhook')}
                >
                  <TestTube className="h-3 w-3 mr-1" />
                  Test
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Alert Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-cyber-orange" />
                <CardTitle>Alert Settings</CardTitle>
              </div>
              <CardDescription>Configure severity thresholds and integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Minimum Severity Threshold</Label>
                <Select
                  value={config.severityThreshold}
                  onValueChange={(value: any) =>
                    setConfig({ ...config, severityThreshold: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical Only</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Only send alerts for this severity level and above
                </p>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-cyber-green" />
                  <div>
                    <Label>SIEM Integration</Label>
                    <p className="text-sm text-muted-foreground">
                      Forward alerts to SIEM platform
                    </p>
                  </div>
                </div>
                <Switch
                  checked={config.siemIntegration}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, siemIntegration: checked })
                  }
                />
              </div>

              {config.siemIntegration && (
                <div className="p-4 rounded-lg bg-cyber-green/10 border border-cyber-green/20">
                  <p className="text-sm text-cyber-green">
                    SIEM integration active. Forwarding to Splunk endpoint.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Email Recipients */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-cyber-cyan" />
                <CardTitle>Alert Recipients</CardTitle>
              </div>
              <CardDescription>Manage email notification recipients</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={newRecipient}
                  onChange={(e) => setNewRecipient(e.target.value)}
                />
                <Button onClick={addRecipient} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-2">
                {config.alertRecipients.map((email) => (
                  <div
                    key={email}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                  >
                    <span className="text-sm font-mono text-foreground">{email}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => removeRecipient(email)}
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

      {/* Severity Guide */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader>
            <CardTitle>Severity Levels</CardTitle>
            <CardDescription>Understanding alert severity classifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {Object.entries(severityConfig).map(([level, config]) => {
                const Icon = config.icon;
                return (
                  <div
                    key={level}
                    className={`p-4 rounded-lg border ${config.bg} border-opacity-30`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className={`h-5 w-5 ${config.color}`} />
                      <span className={`font-semibold capitalize ${config.color}`}>{level}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {level === 'low' && 'Informational events, reconnaissance attempts'}
                      {level === 'medium' && 'Failed login attempts, port scans'}
                      {level === 'high' && 'Active exploitation, malware detected'}
                      {level === 'critical' && 'System compromise, data exfiltration'}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} className="cyber-glow">
          <Save className="mr-2 h-4 w-4" />
          Save Alert Configuration
        </Button>
      </div>
    </Layout>
  );
};

export default AlertsNotifications;
