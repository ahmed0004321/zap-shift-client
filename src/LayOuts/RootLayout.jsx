import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Pages/Shared/Footer/Footer';
import NavBar from '../Pages/Shared/NavBar/NavBar';

const RootLayout = () => {
    return (
        <div className='max-w-7xl mx-auto min-h-screen flex flex-col'>
            <NavBar></NavBar>
             <div className='flex-1'>
             <Outlet></Outlet>
             </div>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;