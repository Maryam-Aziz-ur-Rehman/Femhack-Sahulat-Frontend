import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Clock, Compass, XCircle } from 'lucide-react';
import { BookingTimeline } from '../components/BookingTimeline';
import { Sidebar } from '../components/Sidebar';
import { DashboardSkeleton, EmptyState, ErrorState } from '../components/StateFeedback';
import { StatsCard } from '../components/StatsCard';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { sahulatApi } from '../services/api';
import { Booking } from '../types/sahulat';

export const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const all = await sahulatApi.getBookings();
      setBookings(all.filter((b) => !user || b.customerId === user.id || b.customerId === 'cust-1'));
    } catch {
      setError('Failed to load your bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [user?.id]);

  const handleCancel = async (bookingId: string) => {
    try {
      setUpdatingId(bookingId);
      const updatedAll = await sahulatApi.updateBookingStatus(bookingId, 'Cancelled');
      setBookings(
        updatedAll.filter((b) => !user || b.customerId === user.id || b.customerId === 'cust-1')
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const activeCount = bookings.filter((b) =>
    ['Requested', 'Accepted', 'On the way', 'In Progress'].includes(b.status)
  ).length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col lg:flex-row">
      <Sidebar />

      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-[1200px] pb-20">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E1F]">
              {t.dashboards.customerTitle}
            </h1>
            <p className="text-sm text-[#0A2E1F]/70 mt-1">{t.dashboards.customerSub}</p>
          </div>
          <Link
            to="/providers"
            className="btn-saffron px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 self-start"
          >
            + Book New Service
          </Link>
        </header>

        {loading ? (
          <DashboardSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={loadBookings} />
        ) : (
          <div className="space-y-8">
            {/* Stats Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <StatsCard
                label="Total Bookings"
                value={bookings.length}
                helper="All-time service requests"
                icon={CalendarCheck}
                tone="forest"
              />
              <StatsCard
                label="Active Visits"
                value={activeCount}
                helper="Requested or in progress"
                icon={Clock}
                tone="saffron"
              />
              <StatsCard
                label="Completed Jobs"
                value={completedCount}
                helper="Verified household visits"
                icon={CheckCircle2}
                tone="gold"
              />
            </div>

            {/* Bookings List + Timeline */}
            {bookings.length === 0 ? (
              <EmptyState
                title="No Bookings Yet"
                description="Book a CNIC-verified plumber, electrician, AC tech, or doctor in minutes."
                actionLabel={t.providers.viewAll}
                onAction={() => navigate('/providers')}
              />
            ) : (
              <div className="space-y-6">
                {bookings.map((booking) => {
                  const canCancel =
                    booking.status === 'Requested' || booking.status === 'Accepted';

                  return (
                    <article key={booking.id} className="clay-card p-6 sm:p-8">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-6 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-mono font-bold text-[#FF6B35]">
                              {booking.trackingNumber}
                            </span>
                            <span className="text-xs font-bold text-[#0A2E1F]">
                              {booking.status}
                            </span>
                          </div>

                          <div>
                            <h2 className="text-xl font-extrabold text-[#0A2E1F]">
                              {booking.serviceTitle}
                            </h2>
                            <p className="text-sm text-[#0A2E1F]/75 mt-1">
                              Specialist: <span className="font-bold">{booking.providerName}</span>
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-xs text-[#0A2E1F]/75 pt-2 border-t border-[#0A2E1F]/8">
                            <div>
                              <span className="text-[#0A2E1F]/55 block">Schedule</span>
                              <span className="font-semibold text-[#0A2E1F] tabular-nums">
                                {booking.date} · {booking.timeSlot}
                              </span>
                            </div>
                            <div>
                              <span className="text-[#0A2E1F]/55 block">Estimated Total</span>
                              <span className="font-bold text-[#0A2E1F] tabular-nums">
                                PKR {booking.pricePkr.toLocaleString()}
                              </span>
                            </div>
                            <div className="col-span-2">
                              <span className="text-[#0A2E1F]/55 block">Address</span>
                              <span className="font-medium text-[#0A2E1F]">{booking.address}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <Link
                              to={`/track/${booking.trackingNumber}`}
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0A2E1F] text-[#FFF8EC] text-xs font-bold hover:bg-[#134631] transition-colors"
                            >
                              <Compass className="w-3.5 h-3.5 text-[#FFC857]" />
                              <span>Public Track & QR</span>
                            </Link>

                            {canCancel && (
                              <button
                                type="button"
                                disabled={updatingId === booking.id}
                                onClick={() => handleCancel(booking.id)}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>
                                  {updatingId === booking.id
                                    ? 'Cancelling...'
                                    : t.dashboards.cancelBooking}
                                </span>
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="lg:col-span-6 lg:ps-6 lg:border-s border-[#0A2E1F]/10">
                          <BookingTimeline status={booking.status} timeline={booking.timeline} />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
