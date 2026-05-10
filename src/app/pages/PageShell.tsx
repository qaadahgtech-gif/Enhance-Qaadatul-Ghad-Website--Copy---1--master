import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";

interface PageShellProps {
  title: string;
  subtitle: string;
  breadcrumbs: Array<{ label: string; to?: string }>;
  children: React.ReactNode;
}

export function PageShell({ title, subtitle, breadcrumbs, children }: PageShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-2 items-center">
              {breadcrumbs.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  {item.to ? (
                    <Link to={item.to} className="hover:text-emerald-600">
                      {item.label}
                    </Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                  {index < breadcrumbs.length - 1 && (
                    <span className="text-gray-300">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">{title}</h1>
          <p className="text-lg text-slate-600 mt-4 max-w-3xl">{subtitle}</p>
        </div>
        <div className="space-y-10">{children}</div>
        <div className="mt-12">
          <Link to="/">
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
