import { Layout } from '@/components/layout/Layout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { AttackChart } from '@/components/dashboard/AttackChart';
import { GeoChart } from '@/components/dashboard/GeoChart';
import { AttackTypeChart } from '@/components/dashboard/AttackTypeChart';
import { RecentAttacks } from '@/components/dashboard/RecentAttacks';
import { LiveFeed } from '@/components/dashboard/LiveFeed';
import { HoneypotNodes } from '@/components/dashboard/HoneypotNodes';
import { GlobalStats } from '@/components/dashboard/GlobalStats';
import { SecurityAlerts } from '@/components/dashboard/SecurityAlerts';
import { globalStats } from '@/lib/honeypotData';
import { Shield, AlertTriangle, Activity, Users, Zap, Cpu, Globe, Server } from 'lucide-react';

const Dashboard = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Intelligent Integrated Honeypot Based Detection System</h1>
        <p className="text-muted-foreground">Real-time global honeypot monitoring and threat detection across 6 countries</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 mb-6">
        <StatsCard
          title="Global Nodes"
          value={globalStats.totalNodes}
          icon={<Globe className="h-5 w-5" />}
          variant="default"
          delay={0}
        />
        <StatsCard
          title="Online"
          value={globalStats.onlineNodes}
          icon={<Server className="h-5 w-5" />}
          variant="success"
          delay={0.05}
        />
        <StatsCard
          title="Under Attack"
          value={globalStats.nodesUnderAttack}
          icon={<Zap className="h-5 w-5" />}
          variant="danger"
          delay={0.1}
        />
        <StatsCard
          title="Attacks Today"
          value={globalStats.totalAttacksToday.toLocaleString()}
          icon={<AlertTriangle className="h-5 w-5" />}
          variant="warning"
          delay={0.15}
        />
        <StatsCard
          title="Active Sessions"
          value={globalStats.totalActiveSessions}
          icon={<Activity className="h-5 w-5" />}
          variant="default"
          delay={0.2}
        />
        <StatsCard
          title="Blocked IPs"
          value={globalStats.totalBlockedIPs}
          icon={<Shield className="h-5 w-5" />}
          variant="success"
          delay={0.25}
        />
        <StatsCard
          title="Avg Uptime"
          value={`${globalStats.avgUptime}%`}
          icon={<Cpu className="h-5 w-5" />}
          variant="success"
          delay={0.3}
        />
        <StatsCard
          title="Total Attacks"
          value={`${(globalStats.totalAttacks / 1000).toFixed(0)}K`}
          icon={<Users className="h-5 w-5" />}
          variant="warning"
          delay={0.35}
        />
      </div>

      {/* Honeypot Nodes Grid */}
      <div className="mb-6">
        <HoneypotNodes />
      </div>

      {/* Global Stats */}
      <div className="mb-6">
        <GlobalStats />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <AttackChart />
        <GeoChart />
      </div>

      {/* Middle Row - Security Alerts + Recent Attacks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SecurityAlerts />
        <RecentAttacks />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AttackTypeChart />
        <div className="lg:col-span-2">
          <LiveFeed />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
