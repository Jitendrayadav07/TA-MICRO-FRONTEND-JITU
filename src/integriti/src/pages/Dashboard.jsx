import React, { useState } from 'react';

function Dashboard() {
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const metrics = {
    revenue: { value: '$2.4M', change: '+12.5%', positive: true },
    users: { value: '45.2K', change: '+8.2%', positive: true },
    conversion: { value: '3.2%', change: '-0.5%', positive: false },
    retention: { value: '89.1%', change: '+2.1%', positive: true },
  };

  const MetricCard = ({ title, data, isSelected, onClick }) => (
    <div 
      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
        isSelected 
          ? 'border-primary bg-primary/5' 
          : 'border-border hover:border-primary/50'
      }`}
      onClick={onClick}
    >
      <h3 className="text-sm text-muted-foreground uppercase tracking-wide">{title}</h3>
      <div className="flex items-center justify-between mt-2">
        <span className="text-2xl">{data.value}</span>
        <span className={`text-sm px-2 py-1 rounded ${
          data.positive 
            ? 'text-green-700 bg-green-100' 
            : 'text-red-700 bg-red-100'
        }`}>
          {data.change}
        </span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl mb-2">Integriti Dashboard From Integriti Micro Frontend </h1>
        <p className="text-muted-foreground">
          Monitor key performance indicators and business metrics in real-time. !!
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(metrics).map(([key, data]) => (
          <MetricCard
            key={key}
            title={key.charAt(0).toUpperCase() + key.slice(1)}
            data={data}
            isSelected={selectedMetric === key}
            onClick={() => setSelectedMetric(key)}
          />
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="p-6 border border-border rounded-lg">
        <h3 className="text-lg mb-4">
          {selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)} Trends
        </h3>
        <div className="h-64 bg-muted/30 rounded flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <div className="text-4xl mb-2">📊</div>
            <p>Chart visualization for {selectedMetric} would appear here</p>
            <p className="text-sm mt-1">
              (In a real implementation, this would show interactive charts)
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 border border-border rounded-lg">
          <h3 className="text-lg mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {[
              { type: 'warning', message: 'Conversion rate dropped below 3.5%', time: '2 hours ago' },
              { type: 'success', message: 'Monthly revenue target achieved', time: '1 day ago' },
              { type: 'info', message: 'New user cohort analysis ready', time: '2 days ago' },
            ].map((alert, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-muted/20 rounded">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  alert.type === 'warning' ? 'bg-yellow-500' :
                  alert.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm">{alert.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border border-border rounded-lg">
          <h3 className="text-lg mb-4">Module Info</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Module Version:</span>
              <span>1.2.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last Updated:</span>
              <span>2 hours ago</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="text-green-600">Healthy</span>
            </div>
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-blue-800">
              <p className="text-xs">
                This module is running independently and can be updated without affecting the Shell app.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;