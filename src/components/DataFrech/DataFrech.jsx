import React from 'react';
import { useLoaderData } from 'react-router';
import UserDetals from '../userDetals/userDetals';

const DataFrech = () => {
    const user = useLoaderData()
    console.log(user)
    return (
        <div>
            <div className='space-y-3'>
                {
                    user.map(use => <UserDetals use={use} key={use.id}></UserDetals>)
                }
            </div>
        </div>
    );
};

export default DataFrech;