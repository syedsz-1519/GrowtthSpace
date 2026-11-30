import {
  Landmark,
  BarChart3,
  Package,
  Truck,
  Factory,
  Warehouse,
  Layers,
  BadgeCheck,
  Wrench,
  GitBranch,
  Users,
  Server,
  CheckCheck,
  Clock,
  ReceiptText,
  LayoutGrid,
} from 'lucide-react';

export function ModuleIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'account_balance':
      return <Landmark className={className} />;
    case 'analytics':
      return <BarChart3 className={className} />;
    case 'inventory_2':
      return <Package className={className} />;
    case 'local_shipping':
      return <Truck className={className} />;
    case 'precision_manufacturing':
      return <Factory className={className} />;
    case 'warehouse':
      return <Warehouse className={className} />;
    case 'shelves':
      return <Layers className={className} />;
    case 'verified':
      return <BadgeCheck className={className} />;
    case 'build':
      return <Wrench className={className} />;
    case 'account_tree':
      return <GitBranch className={className} />;
    case 'groups':
      return <Users className={className} />;
    case 'dns':
    case 'database':
      return <Server className={className} />;
    case 'done_all':
      return <CheckCheck className={className} />;
    case 'timelapse':
      return <Clock className={className} />;
    case 'receipt_long':
      return <ReceiptText className={className} />;
    case 'dashboard_customize':
    case 'apps':
    default:
      return <LayoutGrid className={className} />;
  }
}
