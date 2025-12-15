import React from 'react';
import useAuth from '../Hooks/useAuth';
import { Navigate } from 'react-router';
import { useLocation } from 'react-router';
import Loading from '../Pages/Shared/Loader/Loading';

const PrivateRouts = ({children}) => {
    const location = useLocation();
    const {user, loading} = useAuth();
    if(loading){
        return <Loading></Loading>
    }
    if(!user){
        return <Navigate to='/login' state={location.pathname}></Navigate>
    }
    return children;
};

export default PrivateRouts;