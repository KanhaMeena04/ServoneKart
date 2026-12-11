import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import ReportTable from '../components/ReportTable';
import { useReports } from '../../api/reports';

function WalletReports() {
  const navigate = useNavigate();
  const columns = ["User", "Phone", "Wallet Amount", "Action"];
  const { reports, loading, error, fetchWalletReport } = useReports();

  useEffect(() => {
    fetchWalletReport({ page: 1, limit: 20 });
  }, [fetchWalletReport]);

  const data = reports.map(r => ({
    user: r.name || 'Customer',
    phone: r.phone || r.mobile || '-',
    amount: `₹${Number(r.walletAmount || 0).toFixed(2)}`,
    action: (
      <button
        type="button"
        onClick={() => navigate(`/user-profile/${r._id}`)}
        className="px-2.5 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded hover:bg-blue-100 cursor-pointer"
      >
        View Profile
      </button>
    )
  }));

  return (
    <div className="w-full lg:mt-0 p-4 xs:p-5">
      <PageHeader
        title="Wallet Report"
        breadcrumbs={[
          { label: "Wallet Report" },
          { label: "Wallet Report", active: true }
        ]}
      />
      <ReportTable columns={columns} data={data} loading={loading} error={error} />
    </div>
  );
}

export default WalletReports;
