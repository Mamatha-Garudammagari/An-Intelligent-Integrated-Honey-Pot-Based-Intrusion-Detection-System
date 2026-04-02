import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Puzzle,
  Folder,
  Globe,
  FileCode,
  Plus,
  Save,
  Eye,
  Clock,
} from 'lucide-react';
import { defaultDeceptionConfig } from '@/lib/securityData';
import { format } from 'date-fns';

const DeceptionTechniques = () => {
  const [config] = useState(defaultDeceptionConfig);

  const handleSave = () => {
    toast({
      title: 'Deception Configuration Updated',
      description: 'Fake directories, panels, and config files saved.',
    });
  };

  const totalAccesses =
    config.fakeDirectories.reduce((sum, d) => sum + d.accessed, 0) +
    config.fakeAdminPanels.reduce((sum, p) => sum + p.visits, 0) +
    config.fakeConfigFiles.reduce((sum, c) => sum + c.accessed, 0);

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Puzzle className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">Deception Techniques</h1>
        </div>
        <p className="text-muted-foreground">
          Configure fake directories, admin panels, and config files to engage attackers
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-cyan/20">
                  <Folder className="h-5 w-5 text-cyber-cyan" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {config.fakeDirectories.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Fake Directories</p>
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
                  <Globe className="h-5 w-5 text-cyber-purple" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {config.fakeAdminPanels.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Fake Admin Panels</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-orange/20">
                  <FileCode className="h-5 w-5 text-cyber-orange" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {config.fakeConfigFiles.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Fake Config Files</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-green/20">
                  <Eye className="h-5 w-5 text-cyber-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {totalAccesses.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Accesses</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="directories" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="directories" className="flex items-center gap-2">
            <Folder className="h-4 w-4" />
            Directories
          </TabsTrigger>
          <TabsTrigger value="panels" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Admin Panels
          </TabsTrigger>
          <TabsTrigger value="configs" className="flex items-center gap-2">
            <FileCode className="h-4 w-4" />
            Config Files
          </TabsTrigger>
        </TabsList>

        {/* Fake Directories */}
        <TabsContent value="directories">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Folder className="h-5 w-5 text-cyber-cyan" />
                    <CardTitle>Fake Directory Structures</CardTitle>
                  </div>
                  <Button size="sm" className="cyber-glow">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Directory
                  </Button>
                </div>
                <CardDescription>
                  Fake directories that appear to contain sensitive information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Path</TableHead>
                      <TableHead>Files</TableHead>
                      <TableHead>Access Count</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {config.fakeDirectories.map((dir) => (
                      <TableRow key={dir.id}>
                        <TableCell className="font-mono text-cyber-cyan">{dir.path}</TableCell>
                        <TableCell>{dir.files} files</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              dir.accessed > 150
                                ? 'bg-cyber-red/20 text-cyber-red'
                                : dir.accessed > 80
                                ? 'bg-cyber-yellow/20 text-cyber-yellow'
                                : 'bg-cyber-green/20 text-cyber-green'
                            }
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            {dir.accessed}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-cyber-green/20 text-cyber-green">Active</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Fake Admin Panels */}
        <TabsContent value="panels">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-cyber-purple" />
                    <CardTitle>Fake Admin Panels</CardTitle>
                  </div>
                  <Button size="sm" className="cyber-glow">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Panel
                  </Button>
                </div>
                <CardDescription>
                  Decoy login pages that capture attacker credentials
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>URL</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Visits</TableHead>
                      <TableHead>Last Visit</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {config.fakeAdminPanels.map((panel) => (
                      <TableRow key={panel.id}>
                        <TableCell className="font-mono text-cyber-purple">{panel.url}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{panel.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              panel.visits > 800
                                ? 'bg-cyber-red/20 text-cyber-red'
                                : panel.visits > 500
                                ? 'bg-cyber-yellow/20 text-cyber-yellow'
                                : 'bg-cyber-green/20 text-cyber-green'
                            }
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            {panel.visits}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            {format(new Date(panel.lastVisit), 'MMM dd, HH:mm')}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Fake Config Files */}
        <TabsContent value="configs">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCode className="h-5 w-5 text-cyber-orange" />
                    <CardTitle>Fake Configuration Files</CardTitle>
                  </div>
                  <Button size="sm" className="cyber-glow">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Config
                  </Button>
                </div>
                <CardDescription>
                  Decoy config files with fake credentials and settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File Name</TableHead>
                      <TableHead>Path</TableHead>
                      <TableHead>Access Count</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {config.fakeConfigFiles.map((file) => (
                      <TableRow key={file.id}>
                        <TableCell className="font-mono text-cyber-orange">{file.name}</TableCell>
                        <TableCell className="font-mono text-sm text-muted-foreground">
                          {file.path}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              file.accessed > 300
                                ? 'bg-cyber-red/20 text-cyber-red'
                                : file.accessed > 150
                                ? 'bg-cyber-yellow/20 text-cyber-yellow'
                                : 'bg-cyber-green/20 text-cyber-green'
                            }
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            {file.accessed}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-cyber-green/20 text-cyber-green">Active</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Deception Effectiveness */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6"
      >
        <Card>
          <CardHeader>
            <CardTitle>Deception Effectiveness</CardTitle>
            <CardDescription>How well decoys are engaging attackers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-muted/50 text-center">
                <p className="text-3xl font-bold text-cyber-cyan">3.2 min</p>
                <p className="text-sm text-muted-foreground">Avg. Engagement Time</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 text-center">
                <p className="text-3xl font-bold text-cyber-green">78%</p>
                <p className="text-sm text-muted-foreground">Decoy Access Rate</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 text-center">
                <p className="text-3xl font-bold text-cyber-purple">156</p>
                <p className="text-sm text-muted-foreground">Credentials Captured</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} className="cyber-glow">
          <Save className="mr-2 h-4 w-4" />
          Save Deception Configuration
        </Button>
      </div>
    </Layout>
  );
};

export default DeceptionTechniques;
