import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Download, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AnalyticsDashboardProps {
  onNavigate: (page: string) => void;
}

export function AnalyticsDashboard({ onNavigate }: AnalyticsDashboardProps) {
  const monthlyData = [
    { month: 'Jan', applications: 85 },
    { month: 'Feb', applications: 92 },
    { month: 'Mar', applications: 105 },
    { month: 'Apr', applications: 98 },
    { month: 'May', applications: 115 },
    { month: 'Jun', applications: 125 },
    { month: 'Jul', applications: 135 },
    { month: 'Aug', applications: 142 },
    { month: 'Sep', applications: 155 },
    { month: 'Oct', applications: 170 }
  ];

  const fundingData = [
    { name: 'Corporate Donors', value: 45, color: '#3b82f6' },
    { name: 'Individual Donors', value: 30, color: '#8b5cf6' },
    { name: 'Government', value: 15, color: '#10b981' },
    { name: 'Other', value: 10, color: '#f59e0b' }
  ];

  const processingTime = [
    { stage: 'Submission', days: 1 },
    { stage: 'Initial Review', days: 3 },
    { stage: 'Verification', days: 5 },
    { stage: 'Final Decision', days: 7 },
    { stage: 'Notification', days: 2 }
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
              <h1 className="text-xl text-gray-900">Performance Analytics - ASSET Overview</h1>
            </div>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export Report (PDF)
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <Select defaultValue="2025">
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Date Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2025">Year: 2025</SelectItem>
                      <SelectItem value="2024">Year: 2024</SelectItem>
                      <SelectItem value="q4">Q4 2025</SelectItem>
                      <SelectItem value="q3">Q3 2025</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Funding Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="government">Government</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      <SelectItem value="gauteng">Gauteng</SelectItem>
                      <SelectItem value="western-cape">Western Cape</SelectItem>
                      <SelectItem value="kzn">KwaZulu-Natal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Total Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl mb-1">1,254</div>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+12.5%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Approval Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl mb-1">62.6%</div>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+3.2%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Avg Processing Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl mb-1">14 days</div>
                <div className="flex items-center gap-1 text-sm text-red-600">
                  <TrendingUp className="w-4 h-4 rotate-180" />
                  <span>-2 days</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-600">Student Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl mb-1">87%</div>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+5%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Applications Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Total Bursary Applications - Month by Month</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="applications" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Applications"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Funding Allocation and Processing Time */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Funding Allocation - Donor Share (%)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={fundingData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {fundingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Average Processing Time by Stage</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={processingTime}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="stage" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="days" fill="#8b5cf6" name="Days" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Additional Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Applications by Status</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Approved</span>
                      <span className="font-medium">785 (62.6%)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pending</span>
                      <span className="font-medium">325 (25.9%)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Rejected</span>
                      <span className="font-medium">144 (11.5%)</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Top Institutions</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">University of Johannesburg</span>
                      <span className="font-medium">245</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">University of Cape Town</span>
                      <span className="font-medium">198</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">University of Pretoria</span>
                      <span className="font-medium">167</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Funding Distribution</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Total Allocated</span>
                      <span className="font-medium">R12.5M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average per Student</span>
                      <span className="font-medium">R35,500</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Remaining Budget</span>
                      <span className="font-medium">R2.8M</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
