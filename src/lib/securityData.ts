// Security configuration and monitoring data

export interface NetworkSecurityConfig {
  dmzEnabled: boolean;
  firewallRules: FirewallRule[];
  ipWhitelist: string[];
  ipBlacklist: string[];
  natIsolation: boolean;
  segmentationEnabled: boolean;
}

export interface FirewallRule {
  id: string;
  name: string;
  direction: 'inbound' | 'outbound';
  action: 'allow' | 'deny';
  protocol: string;
  port: number | string;
  source: string;
  destination: string;
  enabled: boolean;
}

export interface AccessControlConfig {
  maxLoginAttempts: number;
  sessionTimeout: number;
  rbacEnabled: boolean;
  mfaEnabled: boolean;
  roles: UserRole[];
  fakeCredentials: FakeCredential[];
}

export interface UserRole {
  id: string;
  name: string;
  permissions: string[];
  users: number;
}

export interface FakeCredential {
  id: string;
  username: string;
  password: string;
  accessLevel: string;
  lastUsed: string;
  timesUsed: number;
}

export interface LoggingConfig {
  commandLogging: boolean;
  keystrokeLogging: boolean;
  fileAccessLogging: boolean;
  pcapEnabled: boolean;
  logRetentionDays: number;
  logPath: string;
  maxLogSize: number;
}

export interface AlertConfig {
  emailEnabled: boolean;
  webhookEnabled: boolean;
  telegramEnabled: boolean;
  slackEnabled: boolean;
  siemIntegration: boolean;
  severityThreshold: 'low' | 'medium' | 'high' | 'critical';
  alertRecipients: string[];
}

export interface DecoyDataConfig {
  encryptedDatabases: DecoyDatabase[];
  fakeFiles: DecoyFile[];
  honeytokens: Honeytoken[];
}

export interface DecoyDatabase {
  id: string;
  name: string;
  type: string;
  records: number;
  encrypted: boolean;
  lastAccessed: string;
}

export interface DecoyFile {
  id: string;
  name: string;
  path: string;
  type: string;
  size: string;
  accessAttempts: number;
}

export interface Honeytoken {
  id: string;
  type: string;
  value: string;
  location: string;
  triggered: boolean;
  lastTriggered: string | null;
}

export interface AIDetectionConfig {
  anomalyDetection: boolean;
  patternPrediction: boolean;
  autoClassification: boolean;
  modelType: string;
  confidenceThreshold: number;
  autoRetrainEnabled: boolean;
  retrainInterval: number;
}

export interface SystemHardeningConfig {
  outboundBlocked: boolean;
  autoPatching: boolean;
  containerized: boolean;
  unnecessaryServicesDisabled: boolean;
  lastPatchDate: string;
  osVersion: string;
}

export interface MalwareContainmentConfig {
  sandboxEnabled: boolean;
  executionRestrictions: boolean;
  autoResetEnabled: boolean;
  autoResetInterval: number;
  quarantineEnabled: boolean;
  capturedMalware: CapturedMalware[];
}

export interface CapturedMalware {
  id: string;
  name: string;
  hash: string;
  type: string;
  capturedAt: string;
  analyzed: boolean;
}

export interface DeceptionConfig {
  fakeDirectories: FakeDirectory[];
  fakeAdminPanels: FakePanel[];
  fakeConfigFiles: FakeConfig[];
}

export interface FakeDirectory {
  id: string;
  path: string;
  files: number;
  accessed: number;
}

export interface FakePanel {
  id: string;
  url: string;
  type: string;
  visits: number;
  lastVisit: string;
}

export interface FakeConfig {
  id: string;
  name: string;
  path: string;
  accessed: number;
}

export interface ComplianceConfig {
  warningBannersEnabled: boolean;
  consentNoticeEnabled: boolean;
  logRetentionPolicy: string;
  gdprCompliant: boolean;
  hipaaCompliant: boolean;
  pciCompliant: boolean;
}

// Mock data generators

export const generateFirewallRules = (): FirewallRule[] => [
  { id: 'fw-001', name: 'Allow SSH Honeypot', direction: 'inbound', action: 'allow', protocol: 'TCP', port: 2222, source: 'any', destination: 'honeypot', enabled: true },
  { id: 'fw-002', name: 'Allow Telnet Honeypot', direction: 'inbound', action: 'allow', protocol: 'TCP', port: 23, source: 'any', destination: 'honeypot', enabled: true },
  { id: 'fw-003', name: 'Allow HTTP Honeypot', direction: 'inbound', action: 'allow', protocol: 'TCP', port: 80, source: 'any', destination: 'honeypot', enabled: true },
  { id: 'fw-004', name: 'Block Outbound All', direction: 'outbound', action: 'deny', protocol: 'any', port: '*', source: 'honeypot', destination: 'any', enabled: true },
  { id: 'fw-005', name: 'Allow Logging Server', direction: 'outbound', action: 'allow', protocol: 'TCP', port: 514, source: 'honeypot', destination: 'log-server', enabled: true },
  { id: 'fw-006', name: 'Block Internal Network', direction: 'outbound', action: 'deny', protocol: 'any', port: '*', source: 'honeypot', destination: '10.0.0.0/8', enabled: true },
];

export const generateUserRoles = (): UserRole[] => [
  { id: 'role-001', name: 'Administrator', permissions: ['full_access', 'config', 'logs', 'alerts'], users: 2 },
  { id: 'role-002', name: 'Security Analyst', permissions: ['view_logs', 'view_alerts', 'export'], users: 5 },
  { id: 'role-003', name: 'Viewer', permissions: ['view_dashboard'], users: 10 },
  { id: 'role-004', name: 'Honeypot Admin', permissions: ['config_honeypot', 'view_logs'], users: 3 },
];

export const generateFakeCredentials = (): FakeCredential[] => [
  { id: 'cred-001', username: 'admin', password: 'admin123', accessLevel: 'root', lastUsed: '2024-01-10T14:30:00Z', timesUsed: 1247 },
  { id: 'cred-002', username: 'root', password: 'password', accessLevel: 'root', lastUsed: '2024-01-10T12:15:00Z', timesUsed: 2341 },
  { id: 'cred-003', username: 'user', password: '123456', accessLevel: 'user', lastUsed: '2024-01-10T10:45:00Z', timesUsed: 892 },
  { id: 'cred-004', username: 'test', password: 'test', accessLevel: 'user', lastUsed: '2024-01-09T23:20:00Z', timesUsed: 567 },
  { id: 'cred-005', username: 'guest', password: 'guest', accessLevel: 'guest', lastUsed: '2024-01-10T08:00:00Z', timesUsed: 423 },
];

export const generateDecoyDatabases = (): DecoyDatabase[] => [
  { id: 'db-001', name: 'customers_backup', type: 'MySQL', records: 50000, encrypted: true, lastAccessed: '2024-01-10T11:30:00Z' },
  { id: 'db-002', name: 'financial_data', type: 'PostgreSQL', records: 25000, encrypted: true, lastAccessed: '2024-01-09T16:45:00Z' },
  { id: 'db-003', name: 'user_credentials', type: 'SQLite', records: 10000, encrypted: false, lastAccessed: '2024-01-10T09:15:00Z' },
  { id: 'db-004', name: 'api_keys_store', type: 'MongoDB', records: 500, encrypted: true, lastAccessed: '2024-01-10T14:00:00Z' },
];

export const generateDecoyFiles = (): DecoyFile[] => [
  { id: 'file-001', name: 'passwords.txt', path: '/root/secret/', type: 'text', size: '2.4 KB', accessAttempts: 342 },
  { id: 'file-002', name: 'api_keys.json', path: '/var/www/.config/', type: 'json', size: '1.2 KB', accessAttempts: 156 },
  { id: 'file-003', name: 'backup.sql', path: '/backup/db/', type: 'sql', size: '45.6 MB', accessAttempts: 89 },
  { id: 'file-004', name: 'id_rsa', path: '/home/admin/.ssh/', type: 'key', size: '3.2 KB', accessAttempts: 234 },
  { id: 'file-005', name: '.env.production', path: '/var/www/app/', type: 'env', size: '856 B', accessAttempts: 178 },
];

export const generateHoneytokens = (): Honeytoken[] => [
  { id: 'token-001', type: 'AWS Credential', value: 'AKIA***********EXAMPLE', location: '/root/.aws/credentials', triggered: true, lastTriggered: '2024-01-10T12:30:00Z' },
  { id: 'token-002', type: 'API Key', value: 'sk-***honeypot***token***', location: '/var/www/.env', triggered: true, lastTriggered: '2024-01-09T18:45:00Z' },
  { id: 'token-003', type: 'Database Password', value: 'db_super_secret_pass', location: '/etc/mysql/my.cnf', triggered: false, lastTriggered: null },
  { id: 'token-004', type: 'JWT Secret', value: 'jwt_***_secret_***_key', location: '/app/config.js', triggered: true, lastTriggered: '2024-01-10T08:20:00Z' },
];

export const generateCapturedMalware = (): CapturedMalware[] => [
  { id: 'mal-001', name: 'bot.sh', hash: 'a1b2c3d4e5f6...', type: 'Botnet Script', capturedAt: '2024-01-10T14:20:00Z', analyzed: true },
  { id: 'mal-002', name: 'miner.elf', hash: 'f6e5d4c3b2a1...', type: 'Cryptominer', capturedAt: '2024-01-10T11:45:00Z', analyzed: true },
  { id: 'mal-003', name: 'backdoor.py', hash: '1234567890ab...', type: 'Backdoor', capturedAt: '2024-01-09T22:30:00Z', analyzed: false },
  { id: 'mal-004', name: 'ransomware.exe', hash: 'abcdef123456...', type: 'Ransomware', capturedAt: '2024-01-09T16:10:00Z', analyzed: true },
];

export const generateFakeDirectories = (): FakeDirectory[] => [
  { id: 'dir-001', path: '/root/secret_files/', files: 24, accessed: 156 },
  { id: 'dir-002', path: '/var/www/admin/backup/', files: 12, accessed: 89 },
  { id: 'dir-003', path: '/home/mysql/data/', files: 45, accessed: 67 },
  { id: 'dir-004', path: '/opt/keys/', files: 8, accessed: 234 },
];

export const generateFakePanels = (): FakePanel[] => [
  { id: 'panel-001', url: '/admin', type: 'WordPress Admin', visits: 1234, lastVisit: '2024-01-10T15:00:00Z' },
  { id: 'panel-002', url: '/phpmyadmin', type: 'phpMyAdmin', visits: 892, lastVisit: '2024-01-10T14:30:00Z' },
  { id: 'panel-003', url: '/manager', type: 'Tomcat Manager', visits: 456, lastVisit: '2024-01-10T12:15:00Z' },
  { id: 'panel-004', url: '/cpanel', type: 'cPanel', visits: 678, lastVisit: '2024-01-10T11:00:00Z' },
];

export const generateFakeConfigs = (): FakeConfig[] => [
  { id: 'conf-001', name: 'wp-config.php', path: '/var/www/wordpress/', accessed: 567 },
  { id: 'conf-002', name: '.htaccess', path: '/var/www/html/', accessed: 234 },
  { id: 'conf-003', name: 'settings.py', path: '/opt/django/app/', accessed: 123 },
  { id: 'conf-004', name: 'database.yml', path: '/opt/rails/config/', accessed: 89 },
];

// Default configurations
export const defaultNetworkSecurityConfig: NetworkSecurityConfig = {
  dmzEnabled: true,
  firewallRules: generateFirewallRules(),
  ipWhitelist: ['192.168.1.100', '10.0.0.50'],
  ipBlacklist: ['185.220.101.0/24', '45.33.32.0/24'],
  natIsolation: true,
  segmentationEnabled: true,
};

export const defaultAccessControlConfig: AccessControlConfig = {
  maxLoginAttempts: 5,
  sessionTimeout: 30,
  rbacEnabled: true,
  mfaEnabled: false,
  roles: generateUserRoles(),
  fakeCredentials: generateFakeCredentials(),
};

export const defaultLoggingConfig: LoggingConfig = {
  commandLogging: true,
  keystrokeLogging: true,
  fileAccessLogging: true,
  pcapEnabled: true,
  logRetentionDays: 90,
  logPath: '/var/log/honeypot/',
  maxLogSize: 1024,
};

export const defaultAlertConfig: AlertConfig = {
  emailEnabled: true,
  webhookEnabled: true,
  telegramEnabled: false,
  slackEnabled: true,
  siemIntegration: true,
  severityThreshold: 'medium',
  alertRecipients: ['security@example.com', 'admin@example.com'],
};

export const defaultDecoyDataConfig: DecoyDataConfig = {
  encryptedDatabases: generateDecoyDatabases(),
  fakeFiles: generateDecoyFiles(),
  honeytokens: generateHoneytokens(),
};

export const defaultAIDetectionConfig: AIDetectionConfig = {
  anomalyDetection: true,
  patternPrediction: true,
  autoClassification: true,
  modelType: 'Logistic Regression',
  confidenceThreshold: 0.85,
  autoRetrainEnabled: true,
  retrainInterval: 24,
};

export const defaultSystemHardeningConfig: SystemHardeningConfig = {
  outboundBlocked: true,
  autoPatching: true,
  containerized: true,
  unnecessaryServicesDisabled: true,
  lastPatchDate: '2024-01-08',
  osVersion: 'Ubuntu 22.04 LTS',
};

export const defaultMalwareContainmentConfig: MalwareContainmentConfig = {
  sandboxEnabled: true,
  executionRestrictions: true,
  autoResetEnabled: true,
  autoResetInterval: 24,
  quarantineEnabled: true,
  capturedMalware: generateCapturedMalware(),
};

export const defaultDeceptionConfig: DeceptionConfig = {
  fakeDirectories: generateFakeDirectories(),
  fakeAdminPanels: generateFakePanels(),
  fakeConfigFiles: generateFakeConfigs(),
};

export const defaultComplianceConfig: ComplianceConfig = {
  warningBannersEnabled: true,
  consentNoticeEnabled: true,
  logRetentionPolicy: '90 days',
  gdprCompliant: true,
  hipaaCompliant: false,
  pciCompliant: true,
};
