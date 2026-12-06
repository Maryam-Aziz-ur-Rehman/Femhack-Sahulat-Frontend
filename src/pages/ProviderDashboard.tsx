import React, { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, MapPin, Navigation, Phone, Wrench } from 'lucide-react';
import { BookingTimeline } from '../components/BookingTimeline';
import { Sidebar } from '../components/Sidebar';
import { DashboardSkeleton, EmptyState, ErrorState } from '../components/StateFeedback';
import { StatsCard } from '../components/StatsCard';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { sahulatApi } from '../services/api';
import { Booking, BookingStatus } from '../types/sahulat';

export const ProviderDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [jobs, setJobs] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const targetProviderId = user?.providerId || 'prov-1';

  const loadJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const all = await sahulatApi.getBookings();
      setJobs(all.filter((b) => b.providerId === targetProviderId));
    } catch {
      setError('Failed to load assigned jobs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, [targetProviderId]);

  const advanceStatus = async (bookingId: string, nextStatus: BookingStatus) => {
    try {
      setUpdatingId(bookingId);
      const updated = await sahulatApi.updateBookingStatus(bookingId, nextStatus);
      setJobs(updated.filter((b) => b.providerId === targetProviderId));
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = jobs.filter((j) => j.status === 'Requested').length;
  const activeCount = jobs.filter((j) =>
    ['Accepted', 'On the way', 'In Progress'].includes(j.status)
  ).length;
  const completedCount = jobs.filter((j) => j.status === 'Completed').length;

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col lg:flex-row">
      <Sidebar />

      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-[1200px] pb-20">
        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E1F]">
            {t.dashboards.providerTitle}
          </h1>
          <p className="text-sm text-[#0A2E1F]/70 mt-1">{t.dashboards.providerSub}</p>
        </header>

        {loading ? (
          <DashboardSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={loadJobs} />
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <StatsCard
                label="New Requests"
                value={pendingCount}
                helper="Awaiting your confirmation"
                icon={Briefcase}
                tone="saffron"
              />
              <StatsCard
                label="Active & En Route"
                value={activeCount}
                helper="Accepted or in progress"
                icon={Navigation}
                tone="forest"
              />
              <StatsCard
                label="Completed Jobs"
                value={completedCount}
                helper="Successfully finished"
                icon={CheckCircle2}
                tone="gold"
              />
            </div>

            {jobs.length === 0 ? (
              <EmptyState
                title="No Assigned Jobs Yet"
                description="Incoming customer service requests in your area will appear here."
              />
            ) : (
              <div className="space-y-6">
                {jobs.map((job) => (
                  <article key={job.id} className="clay-card p-6 sm:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-7 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold text-[#FF6B35]">
                            {job.trackingNumber}
                          </span>
                          <span className="text-xs font-bold text-[#0A2E1F]">{job.status}</span>
                        </div>

                        <div>
                          <h2 className="text-xl font-extrabold text-[#0A2E1F]">
                            {job.serviceTitle}
                          </h2>
                          <p className="text-sm text-[#0A2E1F]/75 mt-1">
                            Customer: <span className="font-bold">{job.customerName}</span>
                          </p>
                        </div>

                        <div className="space-y-2 text-xs text-[#0A2E1F]/80 pt-2 border-t border-[#0A2E1F]/8">
                          <p className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#FF6B35] shrink-0" />
                            <span>{job.address}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-[#17593C] shrink-0" />
                            <span className="font-mono tabular-nums">{job.customerPhone}</span>
                          </p>
                          <p>
                            <span className="font-semibold">Slot:</span>{' '}
                            <span className="tabular-nums">
                              {job.date} at {job.timeSlot}
                            </span>{' '}
                            · <span className="font-bold tabular-nums">PKR {job.pricePkr.toLocaleString()}</span>
                          </p>
                          {job.notes && (
                            <p className="p-3 rounded-2xl bg-[#FFF9EF] border border-[#0A2E1F]/8 text-[#0A2E1F]/80">
                              {job.notes}
                            </p>
                          )}
                        </div>

                        {/* Stage Transition Action Buttons */}
                        <div className="flex flex-wrap gap-2.5 pt-2">
                          <button
                            type="button"
                            disabled={job.status !== 'Requested' || updatingId === job.id}
                            onClick={() => advanceStatus(job.id, 'Accepted')}
                            className="px-4 py-2.5 rounded-full text-xs font-bold bg-[#0A2E1F] text-[#FFC857] hover:bg-[#134631] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                          >
                            {t.dashboards.acceptJob}
                          </button>

                          <button
                            type="button"
                            disabled={job.status !== 'Accepted' || updatingId === job.id}
                            onClick={() => advanceStatus(job.id, 'On the way')}
                            className="px-4 py-2.5 rounded-full text-xs font-bold bg-[#FFC857] text-[#0A2E1F] hover:bg-[#f7be42] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                          >
                            {t.dashboards.onTheWay}
                          </button>

                          <button
                            type="button"
                            disabled={job.status !== 'On the way' || updatingId === job.id}
                            onClick={() => advanceStatus(job.id, 'In Progress')}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[#FF6B35] text-white hover:opacity-95 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-opacity"
                          >
                            <Wrench className="w-3.5 h-3.5" />
                            <span>{t.dashboards.startWork}</span>
                          </button>

                          <button
                            type="button"
                            disabled={job.status !== 'In Progress' || updatingId === job.id}
                            onClick={() => advanceStatus(job.id, 'Completed')}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[#17593C] text-white hover:bg-[#0A2E1F] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{t.dashboards.completeJob}</span>
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-5 lg:ps-6 lg:border-s border-[#0A2E1F]/10">
                        <BookingTimeline status={job.status} timeline={job.timeline} />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
