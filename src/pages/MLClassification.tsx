import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { mlClassifications } from '@/lib/mockData';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Brain, Cpu } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const predictionStyles = {
  'Brute Force': 'bg-cyber-red/20 text-cyber-red',
  'Malware': 'bg-cyber-purple/20 text-cyber-purple',
  'Recon': 'bg-cyber-yellow/20 text-cyber-yellow',
  'Exploit': 'bg-cyber-orange/20 text-cyber-orange',
};

const MLClassification = () => {
  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Brain className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">ML Classification</h1>
        </div>
        <p className="text-muted-foreground">AI-powered attack detection and classification results</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card"
      >
        <div className="flex items-center gap-2 border-b border-border p-4">
          <Cpu className="h-5 w-5 text-cyber-cyan" />
          <span className="font-medium text-foreground">Classification Results</span>
          <Badge className="ml-auto bg-cyber-green/20 text-cyber-green">Model Active</Badge>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Attack ID</TableHead>
                <TableHead>Behavior Pattern</TableHead>
                <TableHead>ML Prediction</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mlClassifications.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <TableCell className="font-mono text-cyber-cyan">{item.attackId}</TableCell>
                  <TableCell className="max-w-[250px] truncate">{item.behaviorPattern}</TableCell>
                  <TableCell>
                    <Badge className={cn('text-xs', predictionStyles[item.prediction])}>
                      {item.prediction}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 rounded-full bg-muted overflow-hidden">
                        <div 
                          className="h-full bg-cyber-cyan" 
                          style={{ width: `${item.confidenceScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-mono">{item.confidenceScore}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">
                    {format(new Date(item.timestamp), 'MMM dd, HH:mm')}
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </div>
      </motion.div>
    </Layout>
  );
};

export default MLClassification;
