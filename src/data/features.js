import {
  Bell,
  ClipboardCheck,
  ClipboardList,
  FileBarChart,
  IdCard,
  LayoutDashboard,
  MonitorSmartphone,
  PenLine,
  Warehouse,
} from 'lucide-react';

export const features = [
  {
    id: 'pipeline',
    title: 'Repair Order Pipeline',
    description:
      'Track every job from Open → WIP → Pending → Payment Due → Complete with a clear workshop pipeline.',
    icon: ClipboardList,
    accent: '#5EEAD4',
  },
  {
    id: 'jobcards',
    title: 'Job Cards & Signatures',
    description:
      'Create professional job cards on desktop or browser, then capture digital customer signatures on mobile.',
    icon: PenLine,
    accent: '#FBBF24',
  },
  {
    id: 'parts',
    title: 'Parts Inventory & Approval',
    description:
      'Manage stock, raise part requests linked to repair work, and approve parts before they hit the bay.',
    icon: Warehouse,
    accent: '#38BDF8',
  },
  {
    id: 'accounts',
    title: 'Accounts & Payments',
    description:
      'Stay on top of payment-due jobs, workshop accounts, and settlement visibility in one place.',
    icon: FileBarChart,
    accent: '#F87171',
  },
  {
    id: 'reports',
    title: 'Report Generation',
    description:
      'Generate workshop reports that help you understand throughput, jobs, and operational health.',
    icon: ClipboardCheck,
    accent: '#A78BFA',
  },
  {
    id: 'team',
    title: 'Team & Permissions',
    description:
      'Create employees, assign screen-level permissions, and keep every role focused on the right work.',
    icon: IdCard,
    accent: '#34D399',
  },
  {
    id: 'alerts',
    title: 'Live Notifications',
    description:
      'Get timely updates as jobs move through the pipeline so nothing stalls on the floor.',
    icon: Bell,
    accent: '#FB7185',
  },
  {
    id: 'dashboard',
    title: 'Workshop Dashboard',
    description:
      'See open jobs, quick actions, and order counts at a glance — built for busy garage teams.',
    icon: LayoutDashboard,
    accent: '#FBBF24',
  },
  {
    id: 'sync',
    title: 'Multi-Platform Sync',
    description:
      'One cloud workspace shared across Android, desktop, and browser so your garage stays aligned.',
    icon: MonitorSmartphone,
    accent: '#00ADB5',
  },
];
