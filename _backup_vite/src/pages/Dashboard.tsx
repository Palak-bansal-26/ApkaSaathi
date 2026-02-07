import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Activity, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

// Mock Data for Simulation
const data = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  usage: Math.max(0, Math.sin(i / 3) * 20 + Math.random() * 10 + 10), // Synthetic usage pattern
  threshold: 35, // Static threshold for demo
}));

const recentAlerts = [
  { id: 1, type: 'warning', message: 'Unusual high usage detected', time: '10:30 AM', status: 'Resolved' },
  { id: 2, type: 'danger', message: 'No activity for 4 hours', time: '02:15 AM', status: 'Active' },
  { id: 3, type: 'success', message: 'System armed automatically', time: '09:00 AM', status: 'Info' },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your home safety and electricity usage.</p>
        </div>
        <div className="flex items-center space-x-2">
            <Badge variant="success" className="px-3 py-1 text-sm">
                <ShieldCheck className="mr-1 h-3 w-3" /> System Armed
            </Badge>
            <Button>View Live Monitor</Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Usage</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2 kW</div>
            <p className="text-xs text-muted-foreground">+2.5% from last hour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18.4 kWh</div>
            <p className="text-xs text-muted-foreground">-4% from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">1 Critical, 0 Warnings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">Normal</div>
            <p className="text-xs text-muted-foreground">Monitoring active</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Chart */}
      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Electricity Usage (24h)</CardTitle>
            <CardDescription>
                Real-time usage monitoring vs. expected patterns.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="time"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value}kW`}
                        />
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                            itemStyle={{ color: 'hsl(var(--foreground))' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="usage"
                            stroke="#8884d8"
                            fillOpacity={1}
                            fill="url(#colorUsage)"
                            strokeWidth={2}
                        />
                        {/* Threshold Line Mockup (invisible in AreaChart but logic implies it) */}
                    </AreaChart>
                </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest alerts and system events.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
                {recentAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center">
                        <div className={`mr-4 flex h-9 w-9 items-center justify-center rounded-full border ${
                            alert.type === 'danger' ? 'border-red-200 bg-red-100 text-red-600 dark:border-red-900 dark:bg-red-900/20' :
                            alert.type === 'warning' ? 'border-amber-200 bg-amber-100 text-amber-600 dark:border-amber-900 dark:bg-amber-900/20' :
                            'border-emerald-200 bg-emerald-100 text-emerald-600 dark:border-emerald-900 dark:bg-emerald-900/20'
                        }`}>
                            {alert.type === 'danger' ? <AlertTriangle className="h-4 w-4" /> :
                             alert.type === 'warning' ? <AlertTriangle className="h-4 w-4" /> :
                             <ShieldCheck className="h-4 w-4" />}
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none">{alert.message}</p>
                            <p className="text-xs text-muted-foreground">{alert.time} • {alert.status}</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
