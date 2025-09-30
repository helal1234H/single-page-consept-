import React from 'react';
import { NavLink } from 'react-router';
import { Link } from 'react-router';

const NevBer = () => {
    return (
        <div>
            <h3 className='text-3xl font-bold'> Halw Worild</h3>
            <div className='text-2xl space-x-3 font-bold text-blue-600 hover:underline'>
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"mobails"}>Mobile</NavLink>
                <NavLink to={"laptops"}>laptop</NavLink>
                <NavLink to={'users'}>users</NavLink>
                <NavLink to={"lood"}>looddata</NavLink>
                <NavLink to={"photo"}>UserPhotos</NavLink>
                <NavLink to={"App"}>App</NavLink>

            </div>

        </div>
    );
};

export default NevBer;