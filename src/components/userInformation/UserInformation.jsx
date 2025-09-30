import React from 'react';
import { useLoaderData } from 'react-router';

const UserInformation = () => {
    const user = useLoaderData()
    const { name, website, } = user
    return (
        <div>
            <h1>this is user Information</h1>
            <p>{name}</p>
            <p>{website}</p>
        </div>
    );
};

export default UserInformation;