import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const PaymentHistory = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: payments = [], isLoading } = useQuery({
    queryKey: ["payments", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/payments?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  if (isLoading) {
    return <p className="text-center py-10">Loading payment history...</p>;
  }

  if (!payments.length) {
    return (
      <div className="text-center py-10 text-gray-500">
        No payment history found 📭
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">
        Payment History ({payments.length})
      </h2>

      {/* Desktop Table */}
      <div className="overflow-x-auto hidden md:block">
        <table className="table w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th>#</th>
              <th>Parcel</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Tracking ID</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => (
              <tr key={payment._id} className="hover:bg-gray-50">
                <td>{index + 1}</td>
                <td className="font-medium">{payment.parcelName}</td>
                <td>${payment.amount.toFixed(2)}</td>
                <td>
                  <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                    Paid
                  </span>
                </td>
                <td className="font-mono text-sm text-blue-600">
                  {payment.trackingId || "—"}
                </td>
                <td>{new Date(payment.paidAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {payments.map((payment) => (
          <div key={payment._id} className="border rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold">{payment.parcelName}</h3>
            <p className="text-sm text-gray-500">
              {new Date(payment.paidAt).toLocaleString()}
            </p>

            <div className="flex justify-between mt-2">
              <span className="font-medium">${payment.amount}</span>
              <span className="text-green-600 font-medium">Paid</span>
            </div>

            <p className="mt-2 text-sm">
              <span className="font-medium">Tracking:</span>{" "}
              <span className="font-mono text-blue-600">
                {payment.trackingId || "—"}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentHistory;
