// Honeypot Node Data for Global Deployment

export interface HoneypotNode {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  city: string;
  status: 'online' | 'offline' | 'maintenance' | 'under-attack';
  ipAddress: string;
  services: string[];
  attacksToday: number;
  attacksTotal: number;
  lastAttack: string;
  uptime: number;
  cpuUsage: number;
  memoryUsage: number;
  networkIn: number;
  networkOut: number;
  latitude: number;
  longitude: number;
  activeSessions: number;
  blockedIPs: number;
}

export interface HoneypotAlert {
  id: string;
  nodeId: string;
  nodeName: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export interface AttackConnection {
  id: string;
  sourceCountry: string;
  sourceCity: string;
  targetNodeId: string;
  attackType: string;
  timestamp: string;
  active: boolean;
}

// Generate random metrics for real-time simulation
const generateMetrics = () => ({
  cpuUsage: Math.floor(Math.random() * 60) + 10,
  memoryUsage: Math.floor(Math.random() * 50) + 20,
  networkIn: Math.floor(Math.random() * 500) + 50,
  networkOut: Math.floor(Math.random() * 200) + 20,
  activeSessions: Math.floor(Math.random() * 20),
  blockedIPs: Math.floor(Math.random() * 100) + 50,
});

// Honeypot nodes deployed globally
export const honeypotNodes: HoneypotNode[] = [
  {
    id: 'hp-nl-01',
    name: 'Amsterdam Node',
    country: 'Netherlands',
    countryCode: 'NL',
    city: 'Amsterdam',
    status: 'online',
    ipAddress: '185.45.XX.XXX',
    services: ['SSH', 'HTTP', 'FTP', 'SMTP', 'Telnet'],
    attacksToday: Math.floor(Math.random() * 500) + 200,
    attacksTotal: Math.floor(Math.random() * 50000) + 100000,
    lastAttack: new Date(Date.now() - Math.random() * 300000).toISOString(),
    uptime: 99.97,
    latitude: 52.3676,
    longitude: 4.9041,
    ...generateMetrics(),
  },
  {
    id: 'hp-de-01',
    name: 'Frankfurt Node',
    country: 'Germany',
    countryCode: 'DE',
    city: 'Frankfurt',
    status: 'under-attack',
    ipAddress: '178.63.XX.XXX',
    services: ['SSH', 'HTTP', 'HTTPS', 'MySQL', 'Redis'],
    attacksToday: Math.floor(Math.random() * 800) + 400,
    attacksTotal: Math.floor(Math.random() * 80000) + 150000,
    lastAttack: new Date(Date.now() - Math.random() * 60000).toISOString(),
    uptime: 99.95,
    latitude: 50.1109,
    longitude: 8.6821,
    ...generateMetrics(),
  },
  {
    id: 'hp-cn-01',
    name: 'Shanghai Node',
    country: 'China',
    countryCode: 'CN',
    city: 'Shanghai',
    status: 'online',
    ipAddress: '116.31.XX.XXX',
    services: ['SSH', 'HTTP', 'FTP', 'SMB', 'RDP'],
    attacksToday: Math.floor(Math.random() * 1200) + 600,
    attacksTotal: Math.floor(Math.random() * 100000) + 200000,
    lastAttack: new Date(Date.now() - Math.random() * 120000).toISOString(),
    uptime: 99.92,
    latitude: 31.2304,
    longitude: 121.4737,
    ...generateMetrics(),
  },
  {
    id: 'hp-br-01',
    name: 'São Paulo Node',
    country: 'Brazil',
    countryCode: 'BR',
    city: 'São Paulo',
    status: 'online',
    ipAddress: '177.54.XX.XXX',
    services: ['SSH', 'HTTP', 'Telnet', 'VNC', 'PostgreSQL'],
    attacksToday: Math.floor(Math.random() * 400) + 150,
    attacksTotal: Math.floor(Math.random() * 60000) + 80000,
    lastAttack: new Date(Date.now() - Math.random() * 180000).toISOString(),
    uptime: 99.89,
    latitude: -23.5505,
    longitude: -46.6333,
    ...generateMetrics(),
  },
  {
    id: 'hp-vn-01',
    name: 'Ho Chi Minh Node',
    country: 'Vietnam',
    countryCode: 'VN',
    city: 'Ho Chi Minh City',
    status: 'maintenance',
    ipAddress: '113.161.XX.XXX',
    services: ['SSH', 'HTTP', 'FTP', 'SMTP'],
    attacksToday: Math.floor(Math.random() * 200) + 50,
    attacksTotal: Math.floor(Math.random() * 40000) + 50000,
    lastAttack: new Date(Date.now() - Math.random() * 600000).toISOString(),
    uptime: 98.50,
    latitude: 10.8231,
    longitude: 106.6297,
    ...generateMetrics(),
  },
  {
    id: 'hp-in-01',
    name: 'Mumbai Node',
    country: 'India',
    countryCode: 'IN',
    city: 'Mumbai',
    status: 'online',
    ipAddress: '103.21.XX.XXX',
    services: ['SSH', 'HTTP', 'HTTPS', 'MongoDB', 'Elasticsearch'],
    attacksToday: Math.floor(Math.random() * 600) + 300,
    attacksTotal: Math.floor(Math.random() * 70000) + 120000,
    lastAttack: new Date(Date.now() - Math.random() * 240000).toISOString(),
    uptime: 99.94,
    latitude: 19.0760,
    longitude: 72.8777,
    ...generateMetrics(),
  },
];

// Generate honeypot alerts
export const generateHoneypotAlerts = (): HoneypotAlert[] => {
  const alertTypes = [
    { type: 'critical' as const, messages: [
      'Brute force attack detected - Multiple failed SSH attempts',
      'Potential malware upload attempt blocked',
      'DDoS attack pattern identified',
      'Critical: Unauthorized root access attempt',
    ]},
    { type: 'warning' as const, messages: [
      'Unusual traffic pattern detected',
      'Port scan activity from multiple IPs',
      'Suspicious file download request',
      'High volume of connection attempts',
    ]},
    { type: 'info' as const, messages: [
      'New attacker IP logged',
      'Session captured successfully',
      'Attack signature updated',
      'Daily backup completed',
    ]},
  ];

  const alerts: HoneypotAlert[] = [];
  
  honeypotNodes.forEach(node => {
    const numAlerts = Math.floor(Math.random() * 5) + 1;
    for (let i = 0; i < numAlerts; i++) {
      const alertCategory = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      alerts.push({
        id: `alert-${node.id}-${i}`,
        nodeId: node.id,
        nodeName: node.name,
        type: alertCategory.type,
        message: alertCategory.messages[Math.floor(Math.random() * alertCategory.messages.length)],
        timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
        resolved: Math.random() > 0.7,
      });
    }
  });

  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

// Generate live attack connections for visualization
export const generateAttackConnections = (): AttackConnection[] => {
  const attackSources = [
    { country: 'Russia', city: 'Moscow' },
    { country: 'China', city: 'Beijing' },
    { country: 'United States', city: 'New York' },
    { country: 'Romania', city: 'Bucharest' },
    { country: 'Ukraine', city: 'Kyiv' },
    { country: 'North Korea', city: 'Pyongyang' },
    { country: 'Iran', city: 'Tehran' },
    { country: 'Nigeria', city: 'Lagos' },
  ];

  const attackTypes = ['Brute Force', 'Port Scan', 'SQL Injection', 'XSS', 'DDoS', 'Malware', 'Phishing'];

  const connections: AttackConnection[] = [];
  
  for (let i = 0; i < 15; i++) {
    const source = attackSources[Math.floor(Math.random() * attackSources.length)];
    const targetNode = honeypotNodes[Math.floor(Math.random() * honeypotNodes.length)];
    
    connections.push({
      id: `conn-${i}`,
      sourceCountry: source.country,
      sourceCity: source.city,
      targetNodeId: targetNode.id,
      attackType: attackTypes[Math.floor(Math.random() * attackTypes.length)],
      timestamp: new Date(Date.now() - Math.random() * 60000).toISOString(),
      active: Math.random() > 0.3,
    });
  }

  return connections;
};

// Get aggregated stats across all honeypots
export const getGlobalStats = () => {
  const onlineNodes = honeypotNodes.filter(n => n.status === 'online' || n.status === 'under-attack').length;
  const totalAttacksToday = honeypotNodes.reduce((sum, n) => sum + n.attacksToday, 0);
  const totalAttacks = honeypotNodes.reduce((sum, n) => sum + n.attacksTotal, 0);
  const avgUptime = honeypotNodes.reduce((sum, n) => sum + n.uptime, 0) / honeypotNodes.length;
  const totalActiveSessions = honeypotNodes.reduce((sum, n) => sum + n.activeSessions, 0);
  const totalBlockedIPs = honeypotNodes.reduce((sum, n) => sum + n.blockedIPs, 0);

  return {
    totalNodes: honeypotNodes.length,
    onlineNodes,
    offlineNodes: honeypotNodes.length - onlineNodes,
    totalAttacksToday,
    totalAttacks,
    avgUptime: avgUptime.toFixed(2),
    totalActiveSessions,
    totalBlockedIPs,
    nodesUnderAttack: honeypotNodes.filter(n => n.status === 'under-attack').length,
  };
};

export const honeypotAlerts = generateHoneypotAlerts();
export const attackConnections = generateAttackConnections();
export const globalStats = getGlobalStats();
