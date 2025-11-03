import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DollarSign, Download, LogOut, MessageSquare, TrendingUp, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface DonorDashboardProps {
  onNavigate: (page: string) => void;
}

export function DonorDashboard({ onNavigate }: DonorDashboardProps) {
  const { logout } = useApp();

  const handleLogout = () => {
    logout();
    onNavigate('landing');
  };

  const contributions = [
    { id: '1', student: 'Thabo Mokoena', date: '2025-09-15', amount: 'R25,000', status: 'Active' },
    { id: '2', student: 'Nomsa Dlamini', date: '2025-08-20', amount: 'R30,000', status: 'Active' },
    { id: '3', student: 'Sipho Ndlovu', date: '2025-07-10', amount: 'R20,000', status: 'Completed' },
    { id: '4', student: 'Lerato Khumalo', date: '2025-06-05', amount: 'R25,000', status: 'Active' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl text-gray-900">Donor Portal - Overview</h1>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r min-h-screen p-4">
          <nav className="space-y-2">
            <Button variant="secondary" className="w-full justify-start">
              <TrendingUp className="w-4 h-4 mr-2" />
              Overview
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <DollarSign className="w-4 h-4 mr-2" />
              Contributions
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Users className="w-4 h-4 mr-2" />
              Sponsored Students
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <MessageSquare className="w-4 h-4 mr-2" />
              Messages
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-gray-600">Total Donations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl text-green-600">R1,250,000</div>
                  <p className="text-xs text-gray-500 mt-1">Lifetime contribution</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-gray-600">Students Sponsored</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl text-blue-600">112</div>
                  <p className="text-xs text-gray-500 mt-1">Currently active: 45</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-gray-600">Ongoing Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl text-purple-600">8</div>
                  <p className="text-xs text-gray-500 mt-1">Across 5 institutions</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Contributions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Contributions</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contributions.map((contribution) => (
                      <TableRow key={contribution.id}>
                        <TableCell>{contribution.student}</TableCell>
                        <TableCell>{contribution.date}</TableCell>
                        <TableCell>{contribution.amount}</TableCell>
                        <TableCell>
                          <Badge variant={contribution.status === 'Active' ? 'default' : 'secondary'}>
                            {contribution.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Impact Reports & Messages */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Impact Reports</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Q3 2025 Impact Report</p>
                      <p className="text-sm text-gray-600">45 students funded</p>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Annual Report 2024</p>
                      <p className="text-sm text-gray-600">Full year overview</p>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  <Button className="w-full">View Detailed Report</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">2 unread updates from ASSET Admin</p>
                        <p className="text-xs text-gray-600 mt-1">New funding opportunities available</p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 border rounded-lg">
                      <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Thank you message from Thabo M.</p>
                        <p className="text-xs text-gray-600 mt-1">2 days ago</p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 border rounded-lg">
                      <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Q3 Impact Report Available</p>
                        <p className="text-xs text-gray-600 mt-1">5 days ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Impact Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Your Impact This Year</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-3xl text-green-600 mb-2">45</div>
                    <p className="text-sm text-gray-600">Students Funded</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-3xl text-blue-600 mb-2">89%</div>
                    <p className="text-sm text-gray-600">Pass Rate</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-3xl text-purple-600 mb-2">12</div>
                    <p className="text-sm text-gray-600">Graduates</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-3xl text-orange-600 mb-2">R450K</div>
                    <p className="text-sm text-gray-600">This Year</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
