import React from 'react';
import NevBer from '../NevBer';
import Mobile from '../../Mobile/Mobile';
import { Outlet } from 'react-router';
import Frouter from '../../Frouter/Frouter';
import SidBer from '../../Sidber/SidBer';

const Root = () => {
    return (
        <div>
            <NevBer></NevBer>
            <div className=' flex gap-[250px]'>
                <SidBer></SidBer> </div>
            <Outlet></Outlet>
            <Frouter></Frouter>

        </div>
    );
};

export default Root;