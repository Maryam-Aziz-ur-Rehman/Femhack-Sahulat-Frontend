import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, ClipboardList, Clock, Search, X } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { DashboardSkeleton, EmptyState, ErrorState } from '../components/StateFeedback';
import { StatsCard } from '../components/StatsCard';
import { useLanguage } from '../context/LanguageContext';
import { sahulatApi } from '../services/api';
import { Booking, BookingStatus, Provider, VerificationStatus } from '../types/sahulat';

export const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();

  const [providers, setProviders] = useState<Provider[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'All'>('All');
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [provData, bookData] = await Promise.all([
        sahulatApi.getProviders(),
        sahulatApi.getBookings(),
      ]);
      setProviders(provData);
      setBookings(bookData);
    } catch {
      setError('Unable to load marketplace operations data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleVerify = async (providerId: string, status: VerificationStatus) => {
    try {
      setVerifyingId(providerId);
      const updated = await sahulatApi.updateProviderVerification(providerId, status);
      setProviders(updated);
    } finally {
      setVerifyingId(null);
    }
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      if (statusFilter !== 'All' && b.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${b.trackingNumber} ${b.customerName} ${b.providerName} ${b.city} ${b.serviceTitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, statusFilter, search]);

  const requestedCount = bookings.filter((b) => b.status === 'Requested').length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  return (
    <div className="min-h-screen bg-sahulat-pattern flex flex-col lg:flex-row">
      <Sidebar />

      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-[1240px] pb-20">
        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E1F]">
            {t.dashboards.adminTitle}
          </h1>
          <p className="text-sm text-[#0A2E1F]/70 mt-1">{t.dashboards.adminSub}</p>
        </header>

        {loading ? (
          <DashboardSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={loadData} />
        ) : (
          <div className="space-y-8">
            {/* KPI Stats Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <StatsCard
                label="Total Bookings"
                value={bookings.length}
                helper="Across all Pakistani cities"
                icon={ClipboardList}
                tone="forest"
              />
              <StatsCard
                label="Requested"
                value={requestedCount}
                helper="Awaiting specialist acceptance"
                icon={Clock}
                tone="saffron"
              />
              <StatsCard
                label="Completed"
                value={completedCount}
                helper="Finished & verified jobs"
                icon={CheckCircle2}
                tone="gold"
              />
            </div>

            {/* Provider Verification Table */}
            <section className="clay-card p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0A2E1F]">
                    Provider Verification Queue
                  </h2>
                  <p className="text-xs text-[#0A2E1F]/65 mt-0.5">
                    Approve or reject CNIC-submitted technicians before they appear as verified.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#0A2E1F]/10 text-xs text-[#0A2E1F]/60">
                      <th className="py-3 px-3 text-start font-semibold">Specialist</th>
                      <th className="py-3 px-3 text-start font-semibold">Category</th>
                      <th className="py-3 px-3 text-start font-semibold">City</th>
                      <th className="py-3 px-3 text-start font-semibold">CNIC</th>
                      <th className="py-3 px-3 text-start font-semibold">Status</th>
                      <th className="py-3 px-3 text-end font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0A2E1F]/8">
                    {providers.map((prov) => (
                      <tr key={prov.id} className="hover:bg-[#FFF9EF]/70 transition-colors">
                        <td className="py-3.5 px-3 font-bold text-[#0A2E1F] whitespace-nowrap">
                          {prov.name}
                        </td>
                        <td className="py-3.5 px-3 capitalize text-[#0A2E1F]/80">
                          {t.categories[prov.category]}
                        </td>
                        <td className="py-3.5 px-3 text-[#0A2E1F]/80">{prov.city}</td>
                        <td className="py-3.5 px-3 font-mono text-xs text-[#0A2E1F]/70 tabular-nums">
                          {prov.cnicMasked}
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`text-xs font-bold capitalize ${
                              prov.verificationStatus === 'approved'
                                ? 'text-[#17593C]'
                                : prov.verificationStatus === 'rejected'
                                ? 'text-red-600'
                                : 'text-[#FF6B35]'
                            }`}
                          >
                            {prov.verificationStatus}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-end whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              disabled={
                                prov.verificationStatus === 'approved' || verifyingId === prov.id
                              }
                              onClick={() => handleVerify(prov.id, 'approved')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0A2E1F] text-[#FFC857] text-xs font-bold hover:bg-[#134631] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{t.dashboards.approve}</span>
                            </button>
                            <button
                              type="button"
                              disabled={
                                prov.verificationStatus === 'rejected' || verifyingId === prov.id
                              }
                              onClick={() => handleVerify(prov.id, 'rejected')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold hover:bg-red-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>{t.dashboards.reject}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Bookings Search, Filter & Table */}
            <section className="clay-card p-6 sm:p-7 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-lg font-extrabold text-[#0A2E1F]">All Service Bookings</h2>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#FF6B35] absolute start-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search SH-2026, customer, city..."
                      className="neu-input rounded-full ps-9 pe-4 py-2 text-xs text-[#0A2E1F] w-full sm:w-64"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as BookingStatus | 'All')}
                    className="neu-input rounded-full px-4 py-2 text-xs font-semibold text-[#0A2E1F]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Requested">Requested</option>
                    <option value="Accepted">Accepted</option>
                    <option value="On the way">On the way</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {filteredBookings.length === 0 ? (
                <EmptyState
                  title="No Matching Bookings"
                  description="Clear your search text or switch status filter to All."
                  actionLabel="Reset Search"
                  onAction={() => {
                    setSearch('');
                    setStatusFilter('All');
                  }}
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#0A2E1F]/10 text-xs text-[#0A2E1F]/60">
                        <th className="py-3 px-3 text-start font-semibold">Tracking ID</th>
                        <th className="py-3 px-3 text-start font-semibold">Customer</th>
                        <th className="py-3 px-3 text-start font-semibold">Provider</th>
                        <th className="py-3 px-3 text-start font-semibold">City</th>
                        <th className="py-3 px-3 text-start font-semibold">Schedule</th>
                        <th className="py-3 px-3 text-end font-semibold">Amount</th>
                        <th className="py-3 px-3 text-end font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0A2E1F]/8">
                      {filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-[#FFF9EF]/70 transition-colors">
                          <td className="py-3.5 px-3 font-mono text-xs font-bold text-[#FF6B35] whitespace-nowrap">
                            <Link to={`/track/${b.trackingNumber}`} className="hover:underline">
                              {b.trackingNumber}
                            </Link>
                          </td>
                          <td className="py-3.5 px-3 font-semibold text-[#0A2E1F] whitespace-nowrap">
                            {b.customerName}
                          </td>
                          <td className="py-3.5 px-3 text-[#0A2E1F]/80 whitespace-nowrap">
                            {b.providerName}
                          </td>
                          <td className="py-3.5 px-3 text-[#0A2E1F]/80">{b.city}</td>
                          <td className="py-3.5 px-3 text-xs text-[#0A2E1F]/75 tabular-nums whitespace-nowrap">
                            {b.date} · {b.timeSlot}
                          </td>
                          <td className="py-3.5 px-3 text-end font-bold text-[#0A2E1F] tabular-nums whitespace-nowrap">
                            PKR {b.pricePkr.toLocaleString()}
                          </td>
                          <td className="py-3.5 px-3 text-end font-bold text-xs text-[#0A2E1F] whitespace-nowrap">
                            {b.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
};
