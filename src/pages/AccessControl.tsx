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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  KeyRound,
  Users,
  Shield,
  Clock,
  Lock,
  Save,
  Eye,
  EyeOff,
  UserCheck,
} from 'lucide-react';
import { defaultAccessControlConfig } from '@/lib/securityData';
import { format } from 'date-fns';

const AccessControl = () => {
  const [config, setConfig] = useState(defaultAccessControlConfig);
  const [showPasswords, setShowPasswords] = useState(false);

  const handleSave = () => {
    toast({
      title: 'Access Control Updated',
      description: 'Authentication and RBAC settings saved.',
    });
  };

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <KeyRound className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">Access Control</h1>
        </div>
        <p className="text-muted-foreground">
          Configure authentication, RBAC, and fake credentials for the honeypot
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-cyan/20">
                  <Lock className="h-5 w-5 text-cyber-cyan" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{config.maxLoginAttempts}</p>
                  <p className="text-xs text-muted-foreground">Max Login Attempts</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-purple/20">
                  <Clock className="h-5 w-5 text-cyber-purple" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{config.sessionTimeout}m</p>
                  <p className="text-xs text-muted-foreground">Session Timeout</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-green/20">
                  <Users className="h-5 w-5 text-cyber-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{config.roles.length}</p>
                  <p className="text-xs text-muted-foreground">User Roles</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-orange/20">
                  <KeyRound className="h-5 w-5 text-cyber-orange" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{config.fakeCredentials.length}</p>
                  <p className="text-xs text-muted-foreground">Fake Credentials</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-cyber-cyan" />
                <CardTitle>Authentication Settings</CardTitle>
              </div>
              <CardDescription>Configure login security parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxAttempts">Max Login Attempts</Label>
                  <Input
                    id="maxAttempts"
                    type="number"
                    value={config.maxLoginAttempts}
                    onChange={(e) =>
                      setConfig({ ...config, maxLoginAttempts: parseInt(e.target.value) })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (min)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={config.sessionTimeout}
                    onChange={(e) =>
                      setConfig({ ...config, sessionTimeout: parseInt(e.target.value) })
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Role-Based Access Control (RBAC)</Label>
                    <p className="text-sm text-muted-foreground">Enable granular permission control</p>
                  </div>
                  <Switch
                    checked={config.rbacEnabled}
                    onCheckedChange={(checked) => setConfig({ ...config, rbacEnabled: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Multi-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Require MFA for admin access</p>
                  </div>
                  <Switch
                    checked={config.mfaEnabled}
                    onCheckedChange={(checked) => setConfig({ ...config, mfaEnabled: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-cyber-green" />
                <CardTitle>User Roles</CardTitle>
              </div>
              <CardDescription>Manage access levels and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {config.roles.map((role) => (
                  <div
                    key={role.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                  >
                    <div>
                      <p className="font-medium text-foreground">{role.name}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {role.permissions.slice(0, 3).map((perm) => (
                          <Badge key={perm} variant="outline" className="text-xs">
                            {perm}
                          </Badge>
                        ))}
                        {role.permissions.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{role.permissions.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Badge className="bg-cyber-cyan/20 text-cyber-cyan">{role.users} users</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Fake Credentials */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="h-5 w-5 text-cyber-orange" />
                <CardTitle>Honeypot Credentials</CardTitle>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPasswords(!showPasswords)}
              >
                {showPasswords ? (
                  <EyeOff className="h-4 w-4 mr-1" />
                ) : (
                  <Eye className="h-4 w-4 mr-1" />
                )}
                {showPasswords ? 'Hide' : 'Show'} Passwords
              </Button>
            </div>
            <CardDescription>
              Fake but realistic credentials to attract attackers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Username</TableHead>
                    <TableHead>Password</TableHead>
                    <TableHead>Access Level</TableHead>
                    <TableHead>Last Used</TableHead>
                    <TableHead>Times Used</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {config.fakeCredentials.map((cred) => (
                    <TableRow key={cred.id}>
                      <TableCell className="font-mono text-cyber-cyan">{cred.username}</TableCell>
                      <TableCell className="font-mono">
                        {showPasswords ? cred.password : '••••••••'}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            cred.accessLevel === 'root'
                              ? 'border-cyber-red/50 text-cyber-red'
                              : cred.accessLevel === 'user'
                              ? 'border-cyber-yellow/50 text-cyber-yellow'
                              : 'border-cyber-green/50 text-cyber-green'
                          }
                        >
                          {cred.accessLevel}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {format(new Date(cred.lastUsed), 'MMM dd, HH:mm')}
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-cyber-purple">{cred.timesUsed.toLocaleString()}</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} className="cyber-glow">
          <Save className="mr-2 h-4 w-4" />
          Save Access Control Settings
        </Button>
      </div>
    </Layout>
  );
};

export default AccessControl;
