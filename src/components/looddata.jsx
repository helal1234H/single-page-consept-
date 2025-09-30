import React, { use } from 'react';

const Looddata = ({ promiseData }) => {
    const user = use(promiseData)
    const { name, id } = user
    return (
        <div>
            <h1>This is data</h1>
            <p>{name}, {id}</p>
        </div>
    );
};

export default Looddata;