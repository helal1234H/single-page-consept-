import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PhotoInformation = () => {

    const photos = useLoaderData()
    const { title, body } = photos
    const navigation = useNavigate()
    return (
        <div>
            <h1>{title}</h1>
            <p>{body}</p>

            <button onClick={() => navigation(-1)}>Go back</button>
        </div>
    );
};

export default PhotoInformation;