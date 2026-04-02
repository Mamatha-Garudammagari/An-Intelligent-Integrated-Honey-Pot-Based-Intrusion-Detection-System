import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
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
  Database,
  FileText,
  Key,
  Shield,
  Lock,
  AlertTriangle,
  Eye,
  Plus,
  Save,
  Trash2,
  Search,
  Filter,
} from 'lucide-react';
import { defaultDecoyDataConfig, DecoyDatabase, DecoyFile, Honeytoken } from '@/lib/securityData';
import { format } from 'date-fns';

const DecoyData = () => {
  const [config, setConfig] = useState(defaultDecoyDataConfig);
  
  // Dialog states
  const [isAddDbOpen, setIsAddDbOpen] = useState(false);
  const [isAddFileOpen, setIsAddFileOpen] = useState(false);
  const [isAddTokenOpen, setIsAddTokenOpen] = useState(false);
  
  // Search and filter states
  const [dbSearch, setDbSearch] = useState('');
  const [dbTypeFilter, setDbTypeFilter] = useState<string>('all');
  const [dbEncryptedFilter, setDbEncryptedFilter] = useState<string>('all');
  
  const [fileSearch, setFileSearch] = useState('');
  const [fileTypeFilter, setFileTypeFilter] = useState<string>('all');
  
  const [tokenSearch, setTokenSearch] = useState('');
  const [tokenTypeFilter, setTokenTypeFilter] = useState<string>('all');
  const [tokenStatusFilter, setTokenStatusFilter] = useState<string>('all');
  
  // New item states
  const [newDatabase, setNewDatabase] = useState<Partial<DecoyDatabase>>({
    name: '',
    type: 'MySQL',
    records: 1000,
    encrypted: true,
  });
  
  const [newFile, setNewFile] = useState<Partial<DecoyFile>>({
    name: '',
    path: '/root/',
    type: 'text',
    size: '1 KB',
  });
  
  const [newToken, setNewToken] = useState<Partial<Honeytoken>>({
    type: 'API Key',
    value: '',
    location: '/var/www/',
    triggered: false,
  });

  // Filtered data
  const filteredDatabases = useMemo(() => {
    return config.encryptedDatabases.filter((db) => {
      const matchesSearch = db.name.toLowerCase().includes(dbSearch.toLowerCase());
      const matchesType = dbTypeFilter === 'all' || db.type === dbTypeFilter;
      const matchesEncrypted = dbEncryptedFilter === 'all' || 
        (dbEncryptedFilter === 'encrypted' && db.encrypted) ||
        (dbEncryptedFilter === 'plain' && !db.encrypted);
      return matchesSearch && matchesType && matchesEncrypted;
    });
  }, [config.encryptedDatabases, dbSearch, dbTypeFilter, dbEncryptedFilter]);

  const filteredFiles = useMemo(() => {
    return config.fakeFiles.filter((file) => {
      const matchesSearch = file.name.toLowerCase().includes(fileSearch.toLowerCase()) ||
        file.path.toLowerCase().includes(fileSearch.toLowerCase());
      const matchesType = fileTypeFilter === 'all' || file.type === fileTypeFilter;
      return matchesSearch && matchesType;
    });
  }, [config.fakeFiles, fileSearch, fileTypeFilter]);

  const filteredTokens = useMemo(() => {
    return config.honeytokens.filter((token) => {
      const matchesSearch = token.value.toLowerCase().includes(tokenSearch.toLowerCase()) ||
        token.location.toLowerCase().includes(tokenSearch.toLowerCase());
      const matchesType = tokenTypeFilter === 'all' || token.type === tokenTypeFilter;
      const matchesStatus = tokenStatusFilter === 'all' ||
        (tokenStatusFilter === 'triggered' && token.triggered) ||
        (tokenStatusFilter === 'active' && !token.triggered);
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [config.honeytokens, tokenSearch, tokenTypeFilter, tokenStatusFilter]);

  const handleSave = () => {
    toast({
      title: 'Decoy Data Updated',
      description: 'Fake databases, files, and honeytokens configured.',
    });
  };

  const addDatabase = () => {
    if (newDatabase.name) {
      const db: DecoyDatabase = {
        id: `db-${Date.now()}`,
        name: newDatabase.name || '',
        type: newDatabase.type || 'MySQL',
        records: newDatabase.records || 1000,
        encrypted: newDatabase.encrypted ?? true,
        lastAccessed: new Date().toISOString(),
      };
      setConfig({
        ...config,
        encryptedDatabases: [...config.encryptedDatabases, db],
      });
      setNewDatabase({ name: '', type: 'MySQL', records: 1000, encrypted: true });
      setIsAddDbOpen(false);
      toast({
        title: 'Database Added',
        description: `Decoy database "${db.name}" has been created.`,
      });
    } else {
      toast({
        title: 'Error',
        description: 'Please enter a database name.',
        variant: 'destructive',
      });
    }
  };

  const deleteDatabase = (id: string) => {
    setConfig({
      ...config,
      encryptedDatabases: config.encryptedDatabases.filter((db) => db.id !== id),
    });
    toast({
      title: 'Database Removed',
      description: 'Decoy database has been deleted.',
    });
  };

  const addFile = () => {
    if (newFile.name) {
      const file: DecoyFile = {
        id: `file-${Date.now()}`,
        name: newFile.name || '',
        path: newFile.path || '/root/',
        type: newFile.type || 'text',
        size: newFile.size || '1 KB',
        accessAttempts: 0,
      };
      setConfig({
        ...config,
        fakeFiles: [...config.fakeFiles, file],
      });
      setNewFile({ name: '', path: '/root/', type: 'text', size: '1 KB' });
      setIsAddFileOpen(false);
      toast({
        title: 'File Added',
        description: `Fake file "${file.name}" has been created.`,
      });
    } else {
      toast({
        title: 'Error',
        description: 'Please enter a file name.',
        variant: 'destructive',
      });
    }
  };

  const deleteFile = (id: string) => {
    setConfig({
      ...config,
      fakeFiles: config.fakeFiles.filter((f) => f.id !== id),
    });
    toast({
      title: 'File Removed',
      description: 'Fake file has been deleted.',
    });
  };

  const addHoneytoken = () => {
    if (newToken.value) {
      const token: Honeytoken = {
        id: `token-${Date.now()}`,
        type: newToken.type || 'API Key',
        value: newToken.value || '',
        location: newToken.location || '/var/www/',
        triggered: false,
        lastTriggered: null,
      };
      setConfig({
        ...config,
        honeytokens: [...config.honeytokens, token],
      });
      setNewToken({ type: 'API Key', value: '', location: '/var/www/', triggered: false });
      setIsAddTokenOpen(false);
      toast({
        title: 'Honeytoken Added',
        description: `New ${token.type} honeytoken has been deployed.`,
      });
    } else {
      toast({
        title: 'Error',
        description: 'Please enter a token value.',
        variant: 'destructive',
      });
    }
  };

  const deleteHoneytoken = (id: string) => {
    setConfig({
      ...config,
      honeytokens: config.honeytokens.filter((t) => t.id !== id),
    });
    toast({
      title: 'Honeytoken Removed',
      description: 'Honeytoken has been deleted.',
    });
  };

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Database className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">Decoy Data Security</h1>
        </div>
        <p className="text-muted-foreground">
          Manage encrypted dummy databases, fake files, and honeytokens
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-purple/20">
                  <Database className="h-6 w-6 text-cyber-purple" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {config.encryptedDatabases.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Decoy Databases</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-orange/20">
                  <FileText className="h-6 w-6 text-cyber-orange" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{config.fakeFiles.length}</p>
                  <p className="text-sm text-muted-foreground">Fake Sensitive Files</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-cyber-red/20">
                  <Key className="h-6 w-6 text-cyber-red" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {config.honeytokens.filter((t) => t.triggered).length}/
                    {config.honeytokens.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Honeytokens Triggered</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="databases" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="databases" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Databases
          </TabsTrigger>
          <TabsTrigger value="files" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Fake Files
          </TabsTrigger>
          <TabsTrigger value="honeytokens" className="flex items-center gap-2">
            <Key className="h-4 w-4" />
            Honeytokens
          </TabsTrigger>
        </TabsList>

        {/* Databases Tab */}
        <TabsContent value="databases">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-cyber-purple" />
                    <CardTitle>Encrypted Dummy Databases</CardTitle>
                  </div>
                  <Dialog open={isAddDbOpen} onOpenChange={setIsAddDbOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="cyber-glow">
                        <Plus className="h-4 w-4 mr-1" />
                        Add Database
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border">
                      <DialogHeader>
                        <DialogTitle>Add Decoy Database</DialogTitle>
                        <DialogDescription>Create a new fake database to attract attackers</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="dbName">Database Name</Label>
                          <Input
                            id="dbName"
                            placeholder="e.g., customer_backup_2024"
                            value={newDatabase.name}
                            onChange={(e) => setNewDatabase({ ...newDatabase, name: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label>Database Type</Label>
                            <Select
                              value={newDatabase.type}
                              onValueChange={(v) => setNewDatabase({ ...newDatabase, type: v })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="MySQL">MySQL</SelectItem>
                                <SelectItem value="PostgreSQL">PostgreSQL</SelectItem>
                                <SelectItem value="MongoDB">MongoDB</SelectItem>
                                <SelectItem value="SQLite">SQLite</SelectItem>
                                <SelectItem value="MariaDB">MariaDB</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="records">Number of Records</Label>
                            <Input
                              id="records"
                              type="number"
                              value={newDatabase.records}
                              onChange={(e) => setNewDatabase({ ...newDatabase, records: parseInt(e.target.value) || 0 })}
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div>
                            <Label>Encryption</Label>
                            <p className="text-xs text-muted-foreground">Enable database encryption</p>
                          </div>
                          <Switch
                            checked={newDatabase.encrypted}
                            onCheckedChange={(checked) => setNewDatabase({ ...newDatabase, encrypted: checked })}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddDbOpen(false)}>Cancel</Button>
                        <Button onClick={addDatabase} className="cyber-glow">Add Database</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
                <CardDescription>
                  Fake databases with realistic-looking sensitive data
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search databases..."
                      value={dbSearch}
                      onChange={(e) => setDbSearch(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Select value={dbTypeFilter} onValueChange={setDbTypeFilter}>
                      <SelectTrigger className="w-[140px]">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="MySQL">MySQL</SelectItem>
                        <SelectItem value="PostgreSQL">PostgreSQL</SelectItem>
                        <SelectItem value="MongoDB">MongoDB</SelectItem>
                        <SelectItem value="SQLite">SQLite</SelectItem>
                        <SelectItem value="MariaDB">MariaDB</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={dbEncryptedFilter} onValueChange={setDbEncryptedFilter}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Encryption" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="encrypted">Encrypted</SelectItem>
                        <SelectItem value="plain">Plain</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Database Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Records</TableHead>
                      <TableHead>Encrypted</TableHead>
                      <TableHead>Last Accessed</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDatabases.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          No databases found matching your criteria
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredDatabases.map((db) => (
                        <TableRow key={db.id}>
                          <TableCell className="font-mono text-cyber-cyan">{db.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{db.type}</Badge>
                          </TableCell>
                          <TableCell>{db.records.toLocaleString()}</TableCell>
                          <TableCell>
                            {db.encrypted ? (
                              <Badge className="bg-cyber-green/20 text-cyber-green">
                                <Lock className="h-3 w-3 mr-1" />
                                Encrypted
                              </Badge>
                            ) : (
                              <Badge className="bg-cyber-yellow/20 text-cyber-yellow">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                Plain
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-sm">
                            {format(new Date(db.lastAccessed), 'MMM dd, HH:mm')}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => deleteDatabase(db.id)}
                            >
                              <Trash2 className="h-4 w-4 text-cyber-red" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Fake Files Tab */}
        <TabsContent value="files">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-cyber-orange" />
                    <CardTitle>Fake Sensitive Files</CardTitle>
                  </div>
                  <Dialog open={isAddFileOpen} onOpenChange={setIsAddFileOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="cyber-glow">
                        <Plus className="h-4 w-4 mr-1" />
                        Add File
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border">
                      <DialogHeader>
                        <DialogTitle>Add Fake File</DialogTitle>
                        <DialogDescription>Create a decoy file to detect data theft attempts</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="fileName">File Name</Label>
                          <Input
                            id="fileName"
                            placeholder="e.g., passwords.txt"
                            value={newFile.name}
                            onChange={(e) => setNewFile({ ...newFile, name: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="filePath">File Path</Label>
                          <Input
                            id="filePath"
                            placeholder="e.g., /root/secret/"
                            value={newFile.path}
                            onChange={(e) => setNewFile({ ...newFile, path: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label>File Type</Label>
                            <Select
                              value={newFile.type}
                              onValueChange={(v) => setNewFile({ ...newFile, type: v })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="text">Text</SelectItem>
                                <SelectItem value="json">JSON</SelectItem>
                                <SelectItem value="sql">SQL</SelectItem>
                                <SelectItem value="key">SSH Key</SelectItem>
                                <SelectItem value="env">Environment</SelectItem>
                                <SelectItem value="config">Config</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="fileSize">File Size</Label>
                            <Input
                              id="fileSize"
                              placeholder="e.g., 2.4 KB"
                              value={newFile.size}
                              onChange={(e) => setNewFile({ ...newFile, size: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddFileOpen(false)}>Cancel</Button>
                        <Button onClick={addFile} className="cyber-glow">Add File</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
                <CardDescription>
                  Decoy files that attract and detect data theft attempts
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or path..."
                      value={fileSearch}
                      onChange={(e) => setFileSearch(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={fileTypeFilter} onValueChange={setFileTypeFilter}>
                    <SelectTrigger className="w-[140px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                      <SelectItem value="sql">SQL</SelectItem>
                      <SelectItem value="key">SSH Key</SelectItem>
                      <SelectItem value="env">Environment</SelectItem>
                      <SelectItem value="config">Config</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File Name</TableHead>
                      <TableHead>Path</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Access Attempts</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFiles.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          No files found matching your criteria
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredFiles.map((file) => (
                        <TableRow key={file.id}>
                          <TableCell className="font-mono text-cyber-orange">{file.name}</TableCell>
                          <TableCell className="font-mono text-sm text-muted-foreground">
                            {file.path}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{file.type}</Badge>
                          </TableCell>
                          <TableCell>{file.size}</TableCell>
                          <TableCell>
                            <Badge
                              className={
                                file.accessAttempts > 200
                                  ? 'bg-cyber-red/20 text-cyber-red'
                                  : file.accessAttempts > 100
                                  ? 'bg-cyber-yellow/20 text-cyber-yellow'
                                  : 'bg-cyber-green/20 text-cyber-green'
                              }
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              {file.accessAttempts}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => deleteFile(file.id)}
                            >
                              <Trash2 className="h-4 w-4 text-cyber-red" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Honeytokens Tab */}
        <TabsContent value="honeytokens">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Key className="h-5 w-5 text-cyber-red" />
                    <CardTitle>Honeytokens</CardTitle>
                  </div>
                  <Dialog open={isAddTokenOpen} onOpenChange={setIsAddTokenOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="cyber-glow">
                        <Plus className="h-4 w-4 mr-1" />
                        Add Honeytoken
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border">
                      <DialogHeader>
                        <DialogTitle>Add Honeytoken</DialogTitle>
                        <DialogDescription>Create a fake credential that triggers alerts when used</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label>Token Type</Label>
                          <Select
                            value={newToken.type}
                            onValueChange={(v) => setNewToken({ ...newToken, type: v })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="API Key">API Key</SelectItem>
                              <SelectItem value="AWS Credential">AWS Credential</SelectItem>
                              <SelectItem value="Database Password">Database Password</SelectItem>
                              <SelectItem value="JWT Secret">JWT Secret</SelectItem>
                              <SelectItem value="SSH Key">SSH Key</SelectItem>
                              <SelectItem value="OAuth Token">OAuth Token</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="tokenValue">Token Value</Label>
                          <Input
                            id="tokenValue"
                            placeholder="e.g., sk-***honeypot***token***"
                            value={newToken.value}
                            onChange={(e) => setNewToken({ ...newToken, value: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="tokenLocation">Token Location</Label>
                          <Input
                            id="tokenLocation"
                            placeholder="e.g., /var/www/.env"
                            value={newToken.location}
                            onChange={(e) => setNewToken({ ...newToken, location: e.target.value })}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddTokenOpen(false)}>Cancel</Button>
                        <Button onClick={addHoneytoken} className="cyber-glow">Add Honeytoken</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
                <CardDescription>
                  Fake credentials that trigger alerts when used
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by value or location..."
                      value={tokenSearch}
                      onChange={(e) => setTokenSearch(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Select value={tokenTypeFilter} onValueChange={setTokenTypeFilter}>
                      <SelectTrigger className="w-[150px]">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="API Key">API Key</SelectItem>
                        <SelectItem value="AWS Credential">AWS Credential</SelectItem>
                        <SelectItem value="Database Password">Database Password</SelectItem>
                        <SelectItem value="JWT Secret">JWT Secret</SelectItem>
                        <SelectItem value="SSH Key">SSH Key</SelectItem>
                        <SelectItem value="OAuth Token">OAuth Token</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={tokenStatusFilter} onValueChange={setTokenStatusFilter}>
                      <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="triggered">Triggered</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Triggered</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTokens.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          No honeytokens found matching your criteria
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredTokens.map((token) => (
                        <TableRow key={token.id}>
                          <TableCell>
                            <Badge variant="outline" className="border-cyber-purple/50 text-cyber-purple">
                              {token.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-mono text-sm">{token.value}</TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {token.location}
                          </TableCell>
                          <TableCell>
                            {token.triggered ? (
                              <Badge className="bg-cyber-red/20 text-cyber-red">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                Triggered
                              </Badge>
                            ) : (
                              <Badge className="bg-cyber-green/20 text-cyber-green">
                                <Shield className="h-3 w-3 mr-1" />
                                Active
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-sm">
                            {token.lastTriggered
                              ? format(new Date(token.lastTriggered), 'MMM dd, HH:mm')
                              : '-'}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => deleteHoneytoken(token.id)}
                            >
                              <Trash2 className="h-4 w-4 text-cyber-red" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} className="cyber-glow">
          <Save className="mr-2 h-4 w-4" />
          Save Decoy Data Configuration
        </Button>
      </div>
    </Layout>
  );
};

export default DecoyData;
