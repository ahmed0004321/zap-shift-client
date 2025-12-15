import React from "react";
import useAuth from "../../Hooks/useAuth";
import Loading from "../Shared/Loader/Loading";
import { useForm } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const SendPercel = () => {
  const navigate = useNavigate();
  const { loading, user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const axiosSecure = useAxiosSecure();

  const serviceCenters = useLoaderData();

  const regionDuplicate = serviceCenters.map((c) => c.region);
  const senderRegion = watch("senderRegion");
  const receiverRegion = watch("receiverRegion");
  const regions = [...new Set(regionDuplicate)];

  const districtsByRegion = (region) => {
    if (!region) return [];
    return serviceCenters
      .filter((c) => c.region === region)
      .map((d) => d.district);
  };

  const handleSendPercel = async (data) => {
    const parcelWeight = parseFloat(data.parcelWeight);
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;

    let cost = 0;

    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;

        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;

        cost = extraCharge + minCharge;
      }
    }
    data.cost = cost;
    const result = await Swal.fire({
      title: "Confirm and Continue Payment?",
      text: `Total Cost: ${cost} taka`,
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm",
    });

    // ❌ If user cancels, STOP HERE
    if (!result.isConfirmed) return;

    //save the percelInfo to the database
    try {
      const res = await axiosSecure.post("/parcels", data);
      console.log(res.data);
      if(res.data.insertedId){
        navigate('/dashboard/my-parcels')
        Swal.fire("Your parcel has been placed Please Payment!", "success");
      }

      Swal.fire("Booked!", "Your parcel has been placed!", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to save parcel!", "error");
    }

    // ✅ User confirmed → submit final action here
    Swal.fire({
      title: "Booked!",
      text: "Your parcel has been placed!",
      icon: "success",
    });
    console.log(data);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  const inputStyle =
    "w-full border border-gray-300 focus:border-[#CAEB66] focus:ring-2 focus:ring-[#CAEB66]/40 rounded-lg px-4 py-3 mt-1 transition-all duration-200 outline-none";

  return (
    <form
      onSubmit={handleSubmit(handleSendPercel)}
      className="min-h-screen py-10 px-6 flex justify-center"
    >
      <div className="w-full max-w-7xl mx-auto bg-white shadow-sm rounded-xl p-10 border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Send A Parcel</h1>
        <p className="text-gray-600 mb-8">Enter your parcel details</p>

        {/* Parcel Type */}
        <div className="flex items-center gap-10 mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              {...register("parcelType", { required: true })}
              type="radio"
              value="document"
              defaultChecked
            />
            <span>Document</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              {...register("parcelType", { required: true })}
              type="radio"
              value="non-document"
            />
            <span>Not-Document</span>
          </label>
        </div>

        {/* Parcel Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div>
            <label className="text-sm text-gray-600">Parcel Name</label>
            <input
              {...register("parcelName", {
                required: "Parcel name is required",
              })}
              className={inputStyle}
              placeholder="Parcel Name"
            />
            {errors.parcelName && (
              <p className="text-red-500 text-sm">
                {errors.parcelName.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm text-gray-600">Parcel Weight (KG)</label>
            <input
              {...register("parcelWeight", {
                required: "Weight is required",
                pattern: { value: /^[0-9.]+$/, message: "Enter valid weight" },
              })}
              className={inputStyle}
              placeholder="Parcel Weight (KG)"
            />
            {errors.parcelWeight && (
              <p className="text-red-500 text-sm">
                {errors.parcelWeight.message}
              </p>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Sender Details */}
          <div className="border border-gray-200 p-6 rounded-lg">
            <h2 className="font-semibold text-lg mb-4 text-gray-700">
              Sender Details
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {/* Sender Name */}
              <div>
                <label className="text-sm text-gray-600">Sender Name</label>
                <input
                defaultValue={user?.displayName}
                  {...register("senderName", {
                    required: "Sender name is required",
                  })}
                  className={inputStyle}
                  placeholder="Sender Name"
                />
                {errors.senderName && (
                  <p className="text-red-500 text-sm">
                    {errors.senderName.message}
                  </p>
                )}
              </div>

              {/* Sender Email */}
              <div>
                <label className="text-sm text-gray-600">Sender Email</label>
                <input
                defaultValue={user?.email}
                  {...register("senderEmail", {
                    required: "Sender email is required",
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: "Invalid email",
                    },
                  })}
                  className={inputStyle}
                  placeholder="Sender Email"
                />
                {errors.senderEmail && (
                  <p className="text-red-500 text-sm">
                    {errors.senderEmail.message}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="text-sm text-gray-600">Address</label>
                <input
                  {...register("senderAddress", {
                    required: "Address is required",
                  })}
                  className={inputStyle}
                  placeholder="Address"
                />
                {errors.senderAddress && (
                  <p className="text-red-500 text-sm">
                    {errors.senderAddress.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="text-sm text-gray-600">Sender Phone</label>
                <input
                  {...register("senderPhone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10,14}$/,
                      message: "Invalid phone number",
                    },
                  })}
                  className={inputStyle}
                  placeholder="Sender Phone"
                />
                {errors.senderPhone && (
                  <p className="text-red-500 text-sm">
                    {errors.senderPhone.message}
                  </p>
                )}
              </div>

              {/* Sender Region */}
              <div>
                <label className="text-sm text-gray-600">Sender Region</label>
                <select
                  {...register("senderRegion", {
                    required: "Region is required",
                  })}
                  className={inputStyle}
                >
                  <option value="">Select Region</option>
                  {regions.map((r, i) => (
                    <option key={i} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {errors.senderRegion && (
                  <p className="text-red-500 text-sm">
                    {errors.senderRegion.message}
                  </p>
                )}
              </div>

              {/* Sender District */}
              <div>
                <label className="text-sm text-gray-600">Sender District</label>
                <select
                  {...register("senderDistrict", {
                    required: "District is required",
                  })}
                  className={inputStyle}
                  disabled={!senderRegion}
                >
                  <option value="">Select District</option>
                  {senderRegion &&
                    districtsByRegion(senderRegion).map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                </select>
                {errors.senderDistrict && (
                  <p className="text-red-500 text-sm">
                    {errors.senderDistrict.message}
                  </p>
                )}
              </div>

              {/* Pickup Instruction */}
              <div>
                <label className="text-sm text-gray-600">
                  Pickup Instruction
                </label>
                <textarea
                  {...register("pickupInstruction")}
                  rows="3"
                  className={inputStyle}
                  placeholder="Pickup Instruction"
                />
              </div>
            </div>
          </div>

          {/* Receiver */}
          <div className="border border-gray-200 p-6 rounded-lg">
            <h2 className="font-semibold text-lg mb-4 text-gray-700">
              Receiver Details
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {/* Name */}
              <div>
                <label className="text-sm text-gray-600">Receiver Name</label>
                <input
                  {...register("receiverName", {
                    required: "Receiver name is required",
                  })}
                  className={inputStyle}
                  placeholder="Receiver Name"
                />
                {errors.receiverName && (
                  <p className="text-red-500 text-sm">
                    {errors.receiverName.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-gray-600">Receiver Email</label>
                <input
                  {...register("receiverEmail", {
                    required: "Receiver email is required",
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: "Invalid email",
                    },
                  })}
                  className={inputStyle}
                  placeholder="Receiver Email"
                />
                {errors.receiverEmail && (
                  <p className="text-red-500 text-sm">
                    {errors.receiverEmail.message}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="text-sm text-gray-600">
                  Receiver Address
                </label>
                <input
                  {...register("receiverAddress", {
                    required: "Address is required",
                  })}
                  className={inputStyle}
                  placeholder="Address"
                />
                {errors.receiverAddress && (
                  <p className="text-red-500 text-sm">
                    {errors.receiverAddress.message}
                  </p>
                )}
              </div>

              {/* Contact */}
              <div>
                <label className="text-sm text-gray-600">Receiver Phone</label>
                <input
                  {...register("receiverContact", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10,14}$/,
                      message: "Invalid phone number",
                    },
                  })}
                  className={inputStyle}
                  placeholder="Receiver Contact"
                />
                {errors.receiverContact && (
                  <p className="text-red-500 text-sm">
                    {errors.receiverContact.message}
                  </p>
                )}
              </div>

              {/* Region */}
              <div>
                <label className="text-sm text-gray-600">Receiver Region</label>
                <select
                  {...register("receiverRegion", {
                    required: "Region is required",
                  })}
                  className={inputStyle}
                >
                  <option value="">Select Region</option>
                  {regions.map((r, i) => (
                    <option key={i} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {errors.receiverRegion && (
                  <p className="text-red-500 text-sm">
                    {errors.receiverRegion.message}
                  </p>
                )}
              </div>

              {/* District */}
              <div>
                <label className="text-sm text-gray-600">
                  Receiver District
                </label>
                <select
                  {...register("receiverDistrict", {
                    required: "District is required",
                  })}
                  className={inputStyle}
                  disabled={!receiverRegion}
                >
                  <option value="">Select District</option>
                  {receiverRegion &&
                    districtsByRegion(receiverRegion).map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                </select>
                {errors.receiverDistrict && (
                  <p className="text-red-500 text-sm">
                    {errors.receiverDistrict.message}
                  </p>
                )}
              </div>

              {/* Delivery Instruction */}
              <div>
                <label className="text-sm text-gray-600">
                  Delivery Instruction
                </label>
                <textarea
                  {...register("deliveryInstruction")}
                  rows="3"
                  className={inputStyle}
                  placeholder="Delivery Instruction"
                />
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-6 mb-4">
          * PickUp Time 4pm - 7pm Approx
        </p>

        <button
          type="submit"
          className="bg-[#CAEB66] hover:bg-[#CAEB66] text-black btn px-6 py-3 rounded-md mt-4"
        >
          Proceed to Confirm Booking
        </button>
      </div>
    </form>
  );
};

export default SendPercel;
