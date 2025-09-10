import React from 'react';

interface Module {
  name: string;
  href: string;
  icon: any;
}

interface Props {
  module: Module;
}

export default function Component({ module }: Props) {
  return (
    <div>
      <h3>{module.name}</h3>
      <a href={module.href}>Go to {module.name}</a>
    </div>
  );
}
