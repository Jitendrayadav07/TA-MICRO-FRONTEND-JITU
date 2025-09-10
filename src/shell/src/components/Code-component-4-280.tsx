import React from 'react';

interface Props {
  children?: React.ReactNode;
}

export default function Component({ children }: Props) {
  return (
    <div>
      {children}
    </div>
  );
}
