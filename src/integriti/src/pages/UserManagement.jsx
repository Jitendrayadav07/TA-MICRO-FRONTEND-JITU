import React from 'react';

// User Management page component
const UserManagement = ({ atoms }) => {
  const { Card, CardHeader, CardContent } = atoms;

  return (
    <Card>
      <CardHeader>
        <h3>User Management</h3>
        <p className="text-muted-foreground">Manage user access and permissions</p>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8">
          <p className="text-gray-500">User Management functionality coming soon...</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserManagement;
