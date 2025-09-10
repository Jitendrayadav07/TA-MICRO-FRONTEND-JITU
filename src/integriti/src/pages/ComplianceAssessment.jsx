import React from 'react';

// Compliance Assessment page component
const ComplianceAssessment = ({ atoms }) => {
  const { Card, CardHeader, CardContent } = atoms;

  const metrics = [
    {
      value: '92%',
      label: 'Overall Compliance',
      color: 'text-success'
    },
    {
      value: '3',
      label: 'Pending Reviews',
      color: 'text-warning'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <h3>Compliance Assessment</h3>
        <p className="text-muted-foreground">Assess compliance with current policies</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {metrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className={`text-2xl font-semibold ${metric.color}`}>
                    {metric.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ComplianceAssessment;
