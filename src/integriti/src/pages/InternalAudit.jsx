import React from 'react';

// Internal Audit page component
const InternalAudit = ({ atoms }) => {
  const { Card, CardHeader, CardContent } = atoms;

  return (
    <Card>
      <CardHeader>
        <h3>Internal Audit</h3>
        <p className="text-muted-foreground">Internal audit management and tracking</p>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8">
          <p className="text-gray-500">Internal Audit functionality coming soon...</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default InternalAudit;
