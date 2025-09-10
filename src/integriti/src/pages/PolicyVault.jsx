import React from 'react';

// Policy Vault page component
const PolicyVault = ({ atoms }) => {
  const { Card, CardHeader, CardContent, Badge } = atoms;

  const policies = [
    {
      name: 'Security Policy v2.1',
      status: 'Updated',
      statusColor: 'text-info border-info'
    },
    {
      name: 'Privacy Policy v1.5',
      status: 'Review Needed',
      statusColor: 'text-warning border-warning'
    },
    {
      name: 'Data Retention Policy v1.2',
      status: 'Approved',
      statusColor: 'text-success border-success'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <h3>Policy Vault</h3>
        <p className="text-muted-foreground">Secure storage for all policies</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {policies.map((policy, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-surface border rounded-md">
              <span>{policy.name}</span>
              <Badge variant="outline" className={policy.statusColor}>
                {policy.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default PolicyVault;
