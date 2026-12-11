import React, { useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import ReportTable from '../components/ReportTable';
import { useReports } from '../../api/reports';

function RestaurantReports() {
  const columns = ["Restaurant", "Ratings", "Address", "Total Orders", "Earnings", "Payouts Completed"];
  const { reports, loading, error, fetchRestaurantReport } = useReports();

  useEffect(() => {
    fetchRestaurantReport({ page: 1, limit: 20 });
  }, [fetchRestaurantReport]);

  const data = (reports || []).map(r => ({
    name: typeof r.name === 'object' ? r.name.en || '-' : r.name || '-',
    rating: r.rating ? '⭐'.repeat(Math.min(5, Math.max(1, Math.round(r.rating)))) : 'N/A',
    address: typeof r.address === 'object' ? r.address.en || '-' : r.address || '-',
    orders: Number(r.totalOrders || 0),
    earnings: `₹${Number(r.totalEarnings || 0).toFixed(2)}`,
    payout: `₹${Number(r.payoutsCompleted || 0).toFixed(2)}`
  }));

  return (
    <div className="w-full lg:mt-0 p-4 xs:p-5">
      <PageHeader
        title="Restaurant Report"
        breadcrumbs={[
          { label: "Restaurant Report" },
          { label: "Restaurant Report", active: true }
        ]}
      />
      <ReportTable columns={columns} data={data} loading={loading} error={error} />
    </div>
  );
}

export default RestaurantReports;

