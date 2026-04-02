import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { geoData, attackTypeData, stats } from '@/lib/mockData';
import { Brain, TrendingUp, Shield, AlertTriangle, Cpu, Database } from 'lucide-react';

const mlMetrics = [
  { metric: 'Accuracy', value: 96.2, color: 'hsl(142, 76%, 45%)' },
  { metric: 'Precision', value: 94.8, color: 'hsl(217, 91%, 60%)' },
  { metric: 'Recall', value: 92.5, color: 'hsl(263, 70%, 50%)' },
  { metric: 'F1 Score', value: 93.6, color: 'hsl(25, 95%, 53%)' },
];

const threatCategories = [
  { subject: 'Brute Force', A: 85, fullMark: 100 },
  { subject: 'Port Scan', A: 72, fullMark: 100 },
  { subject: 'Malware', A: 45, fullMark: 100 },
  { subject: 'SQL Injection', A: 38, fullMark: 100 },
  { subject: 'XSS', A: 28, fullMark: 100 },
  { subject: 'DDoS', A: 55, fullMark: 100 },
];

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, '0')}:00`,
  attacks: Math.floor(Math.random() * 80) + 20,
  predicted: Math.floor(Math.random() * 80) + 20,
}));

const Analytics = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Analytics & ML Insights</h1>
        <p className="text-muted-foreground">Machine learning powered threat analysis and predictions</p>
      </div>

      {/* ML Model Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <CardTitle>ML Model Performance</CardTitle>
            </div>
            <CardDescription>Logistic Regression classifier metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mlMetrics.map((metric, index) => (
                <motion.div
                  key={metric.metric}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{metric.metric}</span>
                    <span className="font-bold text-foreground">{metric.value}%</span>
                  </div>
                  <Progress value={metric.value} className="h-2" />
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <Badge variant="outline" className="bg-cyber-green/10 text-cyber-green border-cyber-green/30">
                <Cpu className="mr-1 h-3 w-3" />
                Model: Logistic Regression
              </Badge>
              <Badge variant="outline" className="bg-cyber-blue/10 text-cyber-blue border-cyber-blue/30">
                <Database className="mr-1 h-3 w-3" />
                Training Data: 50,000 samples
              </Badge>
              <Badge variant="outline" className="bg-cyber-purple/10 text-cyber-purple border-cyber-purple/30">
                Last Updated: 2 hours ago
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Attack Prediction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle>Attack Prediction</CardTitle>
              </div>
              <CardDescription>Actual vs ML predicted attacks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 20%)" />
                    <XAxis dataKey="hour" stroke="hsl(215, 20%, 65%)" fontSize={10} />
                    <YAxis stroke="hsl(215, 20%, 65%)" fontSize={10} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(222, 47%, 9%)',
                        border: '1px solid hsl(217, 33%, 20%)',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="attacks"
                      name="Actual"
                      stroke="hsl(0, 84%, 60%)"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      name="Predicted"
                      stroke="hsl(142, 76%, 45%)"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Threat Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <CardTitle>Threat Category Analysis</CardTitle>
              </div>
              <CardDescription>Distribution of threat types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={threatCategories}>
                    <PolarGrid stroke="hsl(217, 33%, 20%)" />
                    <PolarAngleAxis dataKey="subject" stroke="hsl(215, 20%, 65%)" fontSize={11} />
                    <PolarRadiusAxis stroke="hsl(215, 20%, 65%)" />
                    <Radar
                      name="Threat Level"
                      dataKey="A"
                      stroke="hsl(142, 76%, 45%)"
                      fill="hsl(142, 76%, 45%)"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Country Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-cyber-orange" />
                <CardTitle>Geographic Threat Distribution</CardTitle>
              </div>
              <CardDescription>Attacks by country of origin</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={geoData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 20%)" />
                    <XAxis dataKey="country" stroke="hsl(215, 20%, 65%)" fontSize={10} />
                    <YAxis stroke="hsl(215, 20%, 65%)" fontSize={10} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(222, 47%, 9%)',
                        border: '1px solid hsl(217, 33%, 20%)',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="attacks" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Attack Type Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Attack Types</CardTitle>
              <CardDescription>Classification breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={attackTypeData.slice(0, 5)}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="count"
                    >
                      {attackTypeData.slice(0, 5).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(222, 47%, 9%)',
                        border: '1px solid hsl(217, 33%, 20%)',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {attackTypeData.slice(0, 5).map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-muted-foreground truncate">{item.type}</span>
                    </div>
                    <span className="font-medium text-foreground">{item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Analytics;
