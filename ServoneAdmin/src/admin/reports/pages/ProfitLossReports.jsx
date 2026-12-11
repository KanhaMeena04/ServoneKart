import React, { useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import ReportTable from '../components/ReportTable';
import { useReports } from '../../api/reports';

function ProfitLossReports() {
  const columns = ["Order ID", "Customer", "Store", "Bill Amount", "Admin Profit", "Merchant Share", "Rider Share"];
  const { reports, summary, loading, error, fetchProfitLossReport } = useReports();

  useEffect(() => {
    fetchProfitLossReport({ page: 1, limit: 50 });
  }, [fetchProfitLossReport]);

  const data = reports.map(r => {
    let userName = 'N/A';
    if (typeof r.customer === 'object' && r.customer !== null) {
      userName = r.customer.name || 'N/A';
    } else if (typeof r.customer === 'string' && r.customer !== 'N/A') {
      userName = r.customer;
    } else {
      userName = r.user || r.userName || 'N/A';
    }
    const restName = typeof r.restaurant === 'object' ? (r.restaurant?.name || 'N/A') : (r.restaurant || 'N/A');
    const amt = Number(r.billAmount ?? r.amount ?? 0);
    const adminProfit = Number(r.adminCommission ?? 0);
    const restShare = Number(r.restaurantCommission ?? 0);
    const riderShare = Number(r.riderCommission ?? 0);

    return {
      orderId: r.orderId || r._id || '-',
      customer: userName,
      store: restName,
      amount: `₹${amt.toFixed(2)}`,
      adminProfit: `₹${adminProfit.toFixed(2)}`,
      restShare: `₹${restShare.toFixed(2)}`,
      riderShare: `₹${riderShare.toFixed(2)}`,
    };
  });

  return (
    <div className="w-full lg:mt-0 p-4 xs:p-5">
      <PageHeader
        title="Profit & Loss Reports"
        breadcrumbs={[{ label: "Reports" }, { label: "Profit & Loss", active: true }]}
      />
      <ReportTable
        title="Profit & Loss Report"
        columns={columns}
        data={data}
        loading={loading}
        error={error}
        showSummary={Boolean(summary)}
        summaryData={summary || {}}
      />
    </div>
  );
}

export default ProfitLossReports;
