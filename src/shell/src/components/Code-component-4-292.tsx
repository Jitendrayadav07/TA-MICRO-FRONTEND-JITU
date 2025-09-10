import React from 'react';
import { Shield, BarChart3, Eye, Building, DollarSign } from 'lucide-react';

interface ModuleItem {
  name: string;
  href: string;
  icon: any;
}

interface Props {
  modules: { [key: string]: ModuleItem[] };
  currentModule: string;
}

export default function Component({ modules, currentModule }: Props) {
  const moduleItems = modules[currentModule] || [];
  
  return (
    <div>
      <h2>Module Navigation</h2>
      <ul>
        {moduleItems.map((item: ModuleItem, index: number) => (
          <li key={index}>
            <a href={item.href}>{item.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
