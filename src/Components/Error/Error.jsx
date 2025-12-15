import React from 'react';
import error from '../../assets/error404.png';

const Error = () => {
    return (
        <div className='flex justify-center items-center animate-bounce mt-30'>
            <img src={error} alt="" />
        </div>
    );
};

export default Error; 