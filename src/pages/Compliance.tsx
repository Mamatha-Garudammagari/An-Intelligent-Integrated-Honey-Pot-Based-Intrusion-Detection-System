import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Scale,
  FileText,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Save,
  Download,
  Clock,
  ScrollText,
} from 'lucide-react';
import { defaultComplianceConfig } from '@/lib/securityData';

const Compliance = () => {
  const [config, setConfig] = useState(defaultComplianceConfig);

  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showTermsOfService, setShowTermsOfService] = useState(false);

  const handleSave = () => {
    toast({
      title: 'Compliance Settings Updated',
      description: 'Legal and compliance configuration saved.',
    });
  };

  const handleGenerateReport = () => {
    toast({
      title: 'Generating Report',
      description: 'Compliance report is being generated...',
    });
  };

  const complianceStatus = [
    { name: 'GDPR', compliant: config.gdprCompliant, required: true },
    { name: 'HIPAA', compliant: config.hipaaCompliant, required: false },
    { name: 'PCI-DSS', compliant: config.pciCompliant, required: true },
    { name: 'SOC 2', compliant: true, required: false },
    { name: 'ISO 27001', compliant: true, required: false },
  ];

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <Scale className="h-6 w-6 text-cyber-cyan" />
          <h1 className="text-2xl font-bold text-foreground">Legal & Compliance</h1>
        </div>
        <p className="text-muted-foreground">
          Configure warning banners, consent notices, and compliance settings
        </p>
      </div>

      {/* Compliance Overview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-cyber-green" />
                <CardTitle>Compliance Status</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={handleGenerateReport}>
                <Download className="h-4 w-4 mr-1" />
                Generate Report
              </Button>
            </div>
            <CardDescription>Current compliance status across frameworks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {complianceStatus.map((status) => (
                <div
                  key={status.name}
                  className={`p-4 rounded-lg border text-center ${
                    status.compliant
                      ? 'bg-cyber-green/10 border-cyber-green/30'
                      : 'bg-cyber-red/10 border-cyber-red/30'
                  }`}
                >
                  <div className="flex items-center justify-center mb-2">
                    {status.compliant ? (
                      <CheckCircle className="h-8 w-8 text-cyber-green" />
                    ) : (
                      <XCircle className="h-8 w-8 text-cyber-red" />
                    )}
                  </div>
                  <p className="font-semibold text-foreground">{status.name}</p>
                  <Badge
                    className={
                      status.compliant
                        ? 'bg-cyber-green/20 text-cyber-green mt-1'
                        : 'bg-cyber-red/20 text-cyber-red mt-1'
                    }
                  >
                    {status.compliant ? 'Compliant' : 'Non-Compliant'}
                  </Badge>
                  {status.required && (
                    <p className="text-xs text-muted-foreground mt-1">Required</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Legal Notices */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-cyber-cyan" />
                <CardTitle>Legal Notices</CardTitle>
              </div>
              <CardDescription>Configure warning banners and consent notices</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-cyber-yellow" />
                  <div>
                    <Label>Warning Banners</Label>
                    <p className="text-xs text-muted-foreground">
                      Display "Authorized Use Only" banners
                    </p>
                  </div>
                </div>
                <Switch
                  checked={config.warningBannersEnabled}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, warningBannersEnabled: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-cyber-green" />
                  <div>
                    <Label>Activity Consent Notice</Label>
                    <p className="text-xs text-muted-foreground">
                      Notify users that activity is logged
                    </p>
                  </div>
                </div>
                <Switch
                  checked={config.consentNoticeEnabled}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, consentNoticeEnabled: checked })
                  }
                />
              </div>

              {config.warningBannersEnabled && (
                <div className="p-4 rounded-lg bg-cyber-yellow/10 border border-cyber-yellow/30">
                  <p className="text-sm font-mono text-cyber-yellow">
                    ⚠️ WARNING: This system is for authorized use only. All activities are monitored
                    and logged. Unauthorized access is prohibited and will be prosecuted.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Data Retention */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-cyber-orange" />
                <CardTitle>Data Retention Policy</CardTitle>
              </div>
              <CardDescription>Configure log retention and data handling</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Log Retention Period</Label>
                <Select
                  value={config.logRetentionPolicy}
                  onValueChange={(value) =>
                    setConfig({ ...config, logRetentionPolicy: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30 days">30 days</SelectItem>
                    <SelectItem value="60 days">60 days</SelectItem>
                    <SelectItem value="90 days">90 days</SelectItem>
                    <SelectItem value="180 days">180 days</SelectItem>
                    <SelectItem value="1 year">1 year</SelectItem>
                    <SelectItem value="indefinite">Indefinite</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Logs older than this period will be automatically deleted
                </p>
              </div>

              <div className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-cyber-cyan" />
                  <span className="font-medium text-foreground">Current Policy</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Retention: <span className="text-foreground">{config.logRetentionPolicy}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Next purge: <span className="text-foreground">Jan 15, 2024</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Data to delete: <span className="text-foreground">245 MB</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Compliance Toggles */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-cyber-purple" />
              <CardTitle>Compliance Frameworks</CardTitle>
            </div>
            <CardDescription>Enable compliance mode for specific frameworks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">GDPR</h4>
                    <p className="text-xs text-muted-foreground">
                      EU General Data Protection Regulation
                    </p>
                  </div>
                  <Switch
                    checked={config.gdprCompliant}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, gdprCompliant: checked })
                    }
                  />
                </div>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Data anonymization</li>
                  <li>• Right to deletion</li>
                  <li>• Consent management</li>
                </ul>
              </div>

              <div className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">HIPAA</h4>
                    <p className="text-xs text-muted-foreground">
                      Health Insurance Portability Act
                    </p>
                  </div>
                  <Switch
                    checked={config.hipaaCompliant}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, hipaaCompliant: checked })
                    }
                  />
                </div>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• PHI protection</li>
                  <li>• Access controls</li>
                  <li>• Audit logging</li>
                </ul>
              </div>

              <div className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">PCI-DSS</h4>
                    <p className="text-xs text-muted-foreground">
                      Payment Card Industry Standard
                    </p>
                  </div>
                  <Switch
                    checked={config.pciCompliant}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, pciCompliant: checked })
                    }
                  />
                </div>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Cardholder data protection</li>
                  <li>• Network segmentation</li>
                  <li>• Encryption requirements</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Documentation Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6"
      >
        <Card>
          <CardHeader>
            <CardTitle>Documentation & Reports</CardTitle>
            <CardDescription>Access compliance documentation and audit reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto flex-col py-4" onClick={() => setShowPrivacyPolicy(true)}>
                <FileText className="h-6 w-6 mb-2 text-cyber-cyan" />
                <span>Privacy Policy</span>
              </Button>
              <Button variant="outline" className="h-auto flex-col py-4" onClick={() => setShowTermsOfService(true)}>
                <ScrollText className="h-6 w-6 mb-2 text-cyber-purple" />
                <span>Terms of Service</span>
              </Button>
              <Button variant="outline" className="h-auto flex-col py-4">
                <FileText className="h-6 w-6 mb-2 text-cyber-green" />
                <span>Audit Trail</span>
              </Button>
              <Button variant="outline" className="h-auto flex-col py-4">
                <Download className="h-6 w-6 mb-2 text-cyber-orange" />
                <span>Export Data</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <Button onClick={handleSave} className="cyber-glow">
          <Save className="mr-2 h-4 w-4" />
          Save Compliance Settings
        </Button>
      </div>

      {/* Privacy Policy Dialog */}
      <Dialog open={showPrivacyPolicy} onOpenChange={setShowPrivacyPolicy}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-cyber-cyan" />
              Privacy Policy — II-HBDS
            </DialogTitle>
            <DialogDescription>Last updated: February 2026</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <section>
              <h3 className="font-semibold text-foreground mb-1">1. Introduction</h3>
              <p>The Intelligent Integrated Honeypot-Based Detection System (II-HBDS) is designed for academic research and professional cybersecurity purposes. This Privacy Policy outlines how data is collected, processed, stored, and protected within the platform.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">2. Data Collection</h3>
              <p>II-HBDS collects the following categories of data:</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Network traffic logs from honeypot nodes (IP addresses, ports, protocols)</li>
                <li>Authentication attempts and session metadata</li>
                <li>System interaction logs (commands executed, files accessed)</li>
                <li>User account information (email, role, access timestamps)</li>
              </ul>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">3. Purpose of Data Processing</h3>
              <p>All collected data is used exclusively for intrusion detection research, threat analysis, security monitoring, and compliance reporting. Data is never sold or shared with third parties for commercial purposes.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">4. Data Retention</h3>
              <p>Log data is retained according to the configured retention policy (default: 90 days). Users may request early deletion of personal data in accordance with GDPR Article 17 (Right to Erasure).</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">5. Data Security</h3>
              <p>All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Access is restricted via role-based access control (RBAC) and multi-factor authentication where applicable.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">6. User Rights</h3>
              <p>Users have the right to access, rectify, and delete their personal data. Requests can be submitted to the system administrator via the platform's access control module.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">7. Contact</h3>
              <p>For privacy-related inquiries, contact the Data Protection Officer at <span className="text-cyber-cyan">dpo@ii-hbds.security</span>.</p>
            </section>
          </div>
        </DialogContent>
      </Dialog>

      {/* Terms of Service Dialog */}
      <Dialog open={showTermsOfService} onOpenChange={setShowTermsOfService}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ScrollText className="h-5 w-5 text-cyber-purple" />
              Terms of Service — II-HBDS
            </DialogTitle>
            <DialogDescription>Last updated: February 2026</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <section>
              <h3 className="font-semibold text-foreground mb-1">1. Acceptance of Terms</h3>
              <p>By accessing and using the II-HBDS platform, you agree to be bound by these Terms of Service. If you do not agree, you must discontinue use immediately.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">2. Authorized Use</h3>
              <p>This platform is intended solely for authorized cybersecurity research, academic study, and professional security operations. Unauthorized access, misuse, or any activity that violates applicable laws is strictly prohibited.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">3. User Responsibilities</h3>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Maintain the confidentiality of login credentials</li>
                <li>Report any security vulnerabilities or breaches immediately</li>
                <li>Use honeypot data only for legitimate research and defense purposes</li>
                <li>Comply with all applicable local, national, and international laws</li>
              </ul>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">4. Intellectual Property</h3>
              <p>All system components, detection algorithms, ML models, and documentation are the intellectual property of the II-HBDS project. Reproduction or distribution without authorization is prohibited.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">5. Limitation of Liability</h3>
              <p>II-HBDS is provided "as is" for research purposes. The platform makes no guarantees regarding uptime, data accuracy, or detection completeness. Users assume all risk associated with the use of honeypot-derived data.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">6. Monitoring & Logging</h3>
              <p>All user sessions and activities within the platform are monitored and logged for security and compliance purposes. By using the system, you consent to this monitoring.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">7. Termination</h3>
              <p>Access may be revoked at any time for violations of these terms, suspicious activity, or at the discretion of the system administrator.</p>
            </section>
            <section>
              <h3 className="font-semibold text-foreground mb-1">8. Governing Law</h3>
              <p>These terms are governed by applicable cybersecurity and data protection regulations, including GDPR, HIPAA, and PCI-DSS where applicable.</p>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Compliance;
