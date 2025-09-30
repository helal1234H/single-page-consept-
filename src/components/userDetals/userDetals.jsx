import React from 'react';
import { Link, Links } from 'react-router';

const UserDetals = ({ use }) => {

    const { id, name, email, } = use
    return (
        <div>
            <div className='border-2 border-blue-600 space-y-2'>
                <h1>{name}</h1>
                <p>{email}</p>
                <Link to={`/users/${id}`}>Show Details</Link>
            </div>

        </div>
    );
};

export default UserDetals;