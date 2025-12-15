import React from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import useAuth from "../../../Hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Shared/Loader/Loading";
import { AiOutlineDelete, AiOutlineEdit, AiOutlineEye } from "react-icons/ai";
import Swal from "sweetalert2";
import { Link } from "react-router";

const zapshiftColor = "#6C63FF";

const MyParcels = () => {
  const axiosSecure = useAxiosSecure();
  const { loading, user } = useAuth();

  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["myParcels", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user?.email}`);
      return res.data;
    },
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  const handleParcelDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This parcel will be cancelled.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/parcels/${id}`).then(() => {
          refetch();
          Swal.fire({
            title: "Cancelled!",
            text: "Parcel request removed.",
            icon: "success",
          });
        });
      }
    });
  };

  const handleParcelUpdate = (id) => {
    console.log(id);
  }
  console.log(parcels);
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Parcel count: {parcels.length}</h1>

      <div className="overflow-x-auto">
        <table className="table w-full rounded-lg">
          <thead className="bg-gray-100 text-sm">
            <tr>
              <th>#</th>
              <th>Parcel</th>
              <th>Type</th>
              <th>Cost</th>
              <th>Payment</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id} className="hover:bg-gray-50 text-sm">
                <td>{index + 1}</td>
                <td>{parcel.parcelName}</td>
                <td>{parcel.parcelType}</td>
                <td>{parcel.cost}৳</td>

                {/* Payment Column */}
                <td>
                  {parcel.paymentStatus === "paid" ? (
                    <span className="badge badge-success badge-lg text-sm px-3 py-2">
                      Paid
                    </span>
                  ) : (
                    <Link to={`/dashboard/payment/${parcel._id}`} className="btn btn-sm bg-yellow-300 hover:bg-yellow-400 text-black rounded-md px-4">
                      Pay
                    </Link>
                  )}
                </td>

                {/* Delivery Status Column */}
                <td>
                  <span className="badge badge-info">
                    {parcel.deliveryStatus || "Processing"}
                  </span>
                </td>

                {/* Action Buttons */}
                <td className="flex items-center justify-center gap-3 py-3">
                  {/* View */}
                  <button
                    onClick={() => console.log(parcel)}
                    className="p-2 rounded-md btn"
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = zapshiftColor)
                    }
                    onMouseLeave={(e) => (e.target.style.backgroundColor = "")}
                  >
                    <AiOutlineEye size={18} />
                  </button>

                  {/* Edit */}
                  <button
                    onClick={() => handleParcelUpdate(parcel._id)}
                    className="p-2 rounded-md btn"
                  >
                    <AiOutlineEdit size={18} />
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleParcelDelete(parcel._id)}
                    className="p-2 rounded-md btn"
                  >
                    <AiOutlineDelete size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyParcels;
