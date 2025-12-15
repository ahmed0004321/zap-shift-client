import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { Await, useParams } from 'react-router';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Loading from '../../Shared/Loader/Loading';

const Payment = () => {
    const {parcelId} = useParams();
    const axiosSecure = useAxiosSecure();
    const {isLoading, data: parcel} = useQuery({
        queryKey: ['parcels', parcelId],
        queryFn: async ()  => {
            const res = await axiosSecure.get(`/parcels/${parcelId}`);
            return res.data;
        }
    });
    const handlePayment = async () => {
        const paymentInfo = {
            cost: parcel.cost,
            parcelId: parcel._id,
            senderEmail: parcel.senderEmail,
            parcelName: parcel.parcelName
        }
        const res = await axiosSecure.post('/create-checkout-session', paymentInfo);
        console.log(res.data);
        window.location.href = res.data.url;
        return res.data;
    }
    if(isLoading){
        return <Loading></Loading>
    }
    return (
        <div>
            <h1>Pay {parcel.cost}taka for: {parcel?.parcelName}</h1>
            <button onClick={handlePayment} className='btn btn-primary text-black'> Pay</button>
        </div>
    );
};

export default Payment;