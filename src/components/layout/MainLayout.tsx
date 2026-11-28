import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { SEO } from '@/components/SEO';

interface MainLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function MainLayout({ children, title, subtitle }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <SEO
        title={`${title} | نظام اعتماد المستندات`}
        description={subtitle || 'نظام متكامل لإدارة ومراجعة واعتماد المستندات والفواتير وعروض الأسعار مع التكامل مع دفترة.'}
      />
      <Header />
      <div className="flex min-h-screen" dir="rtl">
        <Sidebar />
        <main className="min-w-0 flex-1 p-6">
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="mb-4 text-muted-foreground">{subtitle}</p>}
          {children}
        </main>
      </div>
    </div>
  );
}
