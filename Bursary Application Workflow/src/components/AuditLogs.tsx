import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Download, Search } from 'lucide-react';

interface AuditLogsProps {
  onNavigate: (page: string) => void;
}

export function AuditLogs({ onNavigate }: AuditLogsProps) {
  const auditLogs = [
    {
      timestamp: '2025-10-30 14:32:15',
      action: 'Approved Application',
      user: 'admin01',
      role: 'Bursary Officer',
      status: 'Success',
      details: 'Application #1 - Thabo Mokoena'
    },
    {
      timestamp: '2025-10-30 14:15:08',
      action: 'Updated Donor Report',
      user: 'finance02',
      role: 'Finance Officer',
      status: 'Success',
      details: 'Q3 2025 Report'
    },
    {
      timestamp: '2025-10-30 13:45:22',
      action: 'User Login',
      user: 'admin01',
      role: 'Bursary Officer',
      status: 'Success',
      details: 'IP: 192.168.1.100'
    },
    {
      timestamp: '2025-10-30 13:22:44',
      action: 'Rejected Application',
      user: 'admin03',
      role: 'Senior Officer',
      status: 'Success',
      details: 'Application #45 - Incomplete documents'
    },
    {
      timestamp: '2025-10-30 12:58:31',
      action: 'Failed Login Attempt',
      user: 'unknown',
      role: 'N/A',
      status: 'Failed',
      details: 'Invalid credentials'
    },
    {
      timestamp: '2025-10-30 12:30:15',
      action: 'Generated Analytics Report',
      user: 'admin01',
      role: 'Bursary Officer',
      status: 'Success',
      details: 'Monthly performance report'
    },
    {
      timestamp: '2025-10-30 11:45:09',
      action: 'Document Upload',
      user: 'applicant_u234',
      role: 'Applicant',
      status: 'Success',
      details: 'Proof of registration'
    },
    {
      timestamp: '2025-10-30 11:20:33',
      action: 'Profile Updated',
      user: 'donor_d12',
      role: 'Donor',
      status: 'Success',
      details: 'Contact information'
    },
    {
      timestamp: '2025-10-30 10:55:47',
      action: 'System Backup',
      user: 'system',
      role: 'System',
      status: 'Success',
      details: 'Automated daily backup'
    },
    {
      timestamp: '2025-10-30 10:12:18',
      action: 'Application Submitted',
      user: 'applicant_u567',
      role: 'Applicant',
      status: 'Success',
      details: 'New bursary application'
    },
    {
      timestamp: '2025-10-30 09:45:12',
      action: 'Updated Application Status',
      user: 'admin02',
      role: 'Bursary Officer',
      status: 'Success',
      details: 'Application #32 - Pending to Under Review'
    },
    {
      timestamp: '2025-10-30 09:20:05',
      action: 'Donor Login',
      user: 'donor_d15',
      role: 'Donor',
      status: 'Success',
      details: 'IP: 41.203.45.78'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => onNavigate('admin-dashboard')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-xl text-gray-900">System Audit Logs</h1>
            </div>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export Logs
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Info Alert */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <p className="text-sm text-blue-900">
                <strong>Admin & IT Only:</strong> This section contains sensitive system information. 
                All activities are monitored and recorded for security and compliance purposes.
              </p>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filter Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search logs..."
                    className="pl-10"
                  />
                </div>
                <Select defaultValue="all-actions">
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by Action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-actions">All Actions</SelectItem>
                    <SelectItem value="login">Login/Logout</SelectItem>
                    <SelectItem value="application">Application Changes</SelectItem>
                    <SelectItem value="system">System Events</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all-users">
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by User" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-users">All Users</SelectItem>
                    <SelectItem value="admins">Admins Only</SelectItem>
                    <SelectItem value="applicants">Applicants Only</SelectItem>
                    <SelectItem value="donors">Donors Only</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all-status">
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-status">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Logs Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                        <TableCell>{log.action}</TableCell>
                        <TableCell className="font-mono text-sm">{log.user}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{log.role}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={log.status === 'Success' ? 'default' : 'destructive'}
                          >
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">{log.details}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Stats Summary */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Total Events Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl">247</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Successful Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-green-600">235</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Failed Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-red-600">12</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Active Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-blue-600">45</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
