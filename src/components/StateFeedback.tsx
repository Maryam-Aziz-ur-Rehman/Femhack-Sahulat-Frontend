import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types/sahulat';

export const ProviderGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="clay-card p-6 animate-pulse flex flex-col justify-between gap-5 h-[248px]"
      >
        <div className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-full bg-[#0A2E1F]/10 shrink-0" />
          <div className="flex-1 space-y-2.5 pt-1">
            <div className="h-4 bg-[#0A2E1F]/12 rounded-full w-3/4" />
            <div className="h-3 bg-[#0A2E1F]/8 rounded-full w-5/6" />
            <div className="h-3 bg-[#0A2E1F]/8 rounded-full w-1/2" />
          </div>
        </div>
        <div className="h-10 bg-[#0A2E1F]/8 rounded-2xl w-full" />
      </div>
    ))}
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-32 rounded-[26px] bg-[#0A2E1F]/10" />
      ))}
    </div>
    <div className="h-64 rounded-[28px] bg-[#0A2E1F]/8" />
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <div className="clay-card p-10 text-center max-w-lg mx-auto my-8">
    <div className="w-14 h-14 rounded-2xl bg-[#F6EAD5] text-[#0A2E1F] flex items-center justify-center mx-auto mb-4">
      <Inbox className="w-7 h-7 text-[#FF6B35]" />
    </div>
    <h3 className="text-lg font-bold text-[#0A2E1F]">{title}</h3>
    <p className="text-sm text-[#0A2E1F]/70 mt-1.5 leading-relaxed">{description}</p>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="btn-saffron mt-5 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export const ErrorState: React.FC<{
  message?: string;
  onRetry?: () => void;
}> = ({ message = 'Something went wrong while loading data.', onRetry }) => (
  <div className="clay-card p-8 text-center max-w-lg mx-auto my-8 border-red-200">
    <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-3">
      <AlertTriangle className="w-6 h-6" />
    </div>
    <h3 className="text-base font-bold text-[#0A2E1F]">Unable to Load</h3>
    <p className="text-sm text-[#0A2E1F]/70 mt-1">{message}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A2E1F] text-[#FFF8EC] text-xs font-semibold cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        Retry
      </button>
    )}
  </div>
);

export const ProtectedRoute: React.FC<{
  allowedRoles: UserRole[];
  children: React.ReactNode;
}> = ({ allowedRoles, children }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  return <>{children}</>;
};
