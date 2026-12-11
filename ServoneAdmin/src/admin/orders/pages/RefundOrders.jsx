import { useState, useEffect, useMemo, useCallback } from "react";
import { Visibility, ArrowForward } from "@mui/icons-material";
import OrderTable from "../components/OrderTable";
import SearchIcon from "@mui/icons-material/Search";
import PageHeader from "../../components/PageHeader";
import { useNavigate } from "react-router-dom";
import { useAdminOrders } from "../../api/order.js";
import { mapRefundOrders } from "../../../utils/orderData";
import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../../../utils/utils";

export default function RefundOrders() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [refundRequests, setRefundRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const { orders, loading, refetch } = useAdminOrders({
    status: "refunded",
  });

  const fetchRefundRequests = useCallback(async () => {
    setLoadingRequests(true);
    try {
      const token = localStorage.getItem("token") || localStorage.getItem("adminToken");
      const res = await axios.get(`${API_BASE_URL}/api/admin/refunds`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      });
      setRefundRequests(Array.isArray(res.data?.refunds) ? res.data.refunds : []);
    } catch (err) {
      console.error("Failed to fetch refund requests:", err);
    } finally {
      setLoadingRequests(false);
    }
  }, []);

  useEffect(() => {
    fetchRefundRequests();
  }, [fetchRefundRequests]);

  const handleRefundDecision = async (refundId, action) => {
    setBusyId(refundId);
    try {
      const token = localStorage.getItem("token") || localStorage.getItem("adminToken");
      await axios.put(
        `${API_BASE_URL}/api/admin/refunds/${refundId}/${action}`,
        {},
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        }
      );
      toast.success(action === "approve" ? "Refund approved & processed!" : "Refund request rejected");
      fetchRefundRequests();
      refetch();
    } catch (err) {
      toast.error(err?.response?.data?.message || `Failed to ${action} refund`);
    } finally {
      setBusyId(null);
    }
  };

  const refundOrders = useMemo(() => {
    const mapped = mapRefundOrders(orders);
    if (!searchQuery.trim()) return mapped;
    const q = searchQuery.toLowerCase();
    return mapped.filter(
      (r) =>
        String(r.orderId || "").toLowerCase().includes(q) ||
        String(r.customerName || "").toLowerCase().includes(q) ||
        String(r.restaurant || "").toLowerCase().includes(q)
    );
  }, [orders, searchQuery]);

  const refundOrdersColumns = [
    {
      key: "orderId",
      label: "Order ID",
      render: (row) => (
        <span className="flex items-center gap-2 font-medium text-gray-700">
          {row.icon}
          {row.orderId}
        </span>
      ),
    },
    {
      key: "view",
      label: "View Order",
      render: (row) => (
        <Visibility
          className="text-gray-500 cursor-pointer"
          onClick={() => navigate(`/view-order/${row.id}`)}
        />
      ),
    },
    {
      key: "action",
      label: "Action",
      render: (row) => (
        <ArrowForward
          className="text-blue-600 cursor-pointer hover:translate-x-0.5 transition"
          onClick={() => navigate(`/view-order/${row.id}`)}
        />
      ),
    },
    {
      key: "customerName",
      label: "Customer Name",
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-800 text-xs">{row.customerName}</p>
          <p className="text-[11px] text-gray-500 font-mono">
            {row.customerId ? <span className="text-emerald-700 font-semibold mr-1">#{row.customerId}</span> : null}
            {row.customerMobile && row.customerMobile !== "—" ? row.customerMobile : "—"}
          </p>
        </div>
      ),
    },
    {
      key: "orderType",
      label: "Order Type",
      render: (row) => (
        <span
          className={`px-2.5 py-1 text-xs rounded-full font-semibold ${
            row.orderType === "Delivery"
              ? "bg-green-100 text-green-700 border border-green-200"
              : "bg-purple-100 text-purple-700 border border-purple-200"
          }`}
        >
          {row.orderType}
        </span>
      ),
    },
    {
      key: "restaurant",
      label: "Vendor Partner",
      render: (row) => (
        <div>
          <span className="font-semibold text-gray-800 text-xs block truncate max-w-[160px]" title={row.restaurant}>
            {row.restaurant}
          </span>
          {row.restaurantId ? (
            <span className="text-[10px] font-semibold text-blue-700 font-mono">#{row.restaurantId}</span>
          ) : null}
        </div>
      ),
    },
    { key: "date", label: "Date" },
    {
      key: "address",
      label: "Address",
      render: (row) => (
        <div className="max-w-[320px] truncate" title={row.address}>
          {row.address}
        </div>
      ),
    },
    {
      key: "paymentMode",
      label: "Payment Mode",
      render: (row) => (
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            row.paymentMode === "COD"
              ? "bg-green-100 text-green-700"
              : "bg-orange-100 text-orange-600"
          }`}
        >
          {row.paymentMode === "COD" ? "COD" : "Online Payment"}
        </span>
      ),
    },
    {
      key: "total",
      label: "Total",
      render: (row) => `₹ ${Number(row.total).toFixed(2)}`,
    },
    // {
    //   key: "more",
    //   label: "",
    //   render: () => (
    //     <button className="p-2 hover:bg-gray-100 rounded">
    //       <MoreVertical size={16} />
    //     </button>
    //   ),
    // },
  ];

  return (
    <div className="w-full px-6 py-4">
      <PageHeader
        title="Refund Orders"
        breadcrumbs={[
          { label: "Order Management" },
          { label: "Refund Orders", active: true },
        ]}
      />

      <div className="flex items-center justify-between mb-4">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Refunded Orders..."
            className="pl-10 pr-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Refund Requests Queue */}
      <div className="mb-6 bg-white rounded-xl border border-gray-200 p-4 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-gray-900">
            Refund Requests Queue ({refundRequests.length})
          </h3>
          <button
            type="button"
            onClick={fetchRefundRequests}
            className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
          >
            {loadingRequests ? "Refreshing..." : "Refresh Queue"}
          </button>
        </div>
        {refundRequests.length === 0 ? (
          <p className="text-xs text-gray-500">No refund requests found in database.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-gray-600 uppercase text-[10px]">
                <tr>
                  <th className="p-2">Order</th>
                  <th className="p-2">Customer</th>
                  <th className="p-2">Amount</th>
                  <th className="p-2">Reason</th>
                  <th className="p-2">Status</th>
                  <th className="p-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {refundRequests.map((reqItem) => (
                  <tr key={reqItem._id}>
                    <td className="p-2 font-mono font-bold">
                      {reqItem.order?.orderNumber || String(reqItem.order?._id || reqItem.order || "").slice(-8).toUpperCase()}
                    </td>
                    <td className="p-2">{reqItem.user?.name || reqItem.user?.mobile || "Customer"}</td>
                    <td className="p-2 font-bold text-emerald-700">₹{Number(reqItem.refundAmount ?? reqItem.amount ?? 0).toFixed(2)}</td>
                    <td className="p-2">{reqItem.reason || "Customer"}</td>
                    <td className="p-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        reqItem.status === "pending"
                          ? "bg-amber-100 text-amber-800"
                          : reqItem.status === "rejected"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {reqItem.status}
                      </span>
                    </td>
                    <td className="p-2 text-right space-x-2">
                      {reqItem.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            disabled={busyId === reqItem._id}
                            onClick={() => handleRefundDecision(reqItem._id, "approve")}
                            className="px-2.5 py-1 rounded bg-emerald-600 text-white font-semibold hover:bg-emerald-700 cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            disabled={busyId === reqItem._id}
                            onClick={() => handleRefundDecision(reqItem._id, "reject")}
                            className="px-2.5 py-1 rounded bg-rose-600 text-white font-semibold hover:bg-rose-700 cursor-pointer"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => navigate(`/view-order/${reqItem.order?._id || reqItem.order}`)}
                          className="text-blue-600 font-semibold hover:underline cursor-pointer"
                        >
                          View Order
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="p-6">
        <OrderTable
          columns={refundOrdersColumns}
          data={refundOrders}
          loading={loading}
        />
      </div>
    </div>
  );
}
