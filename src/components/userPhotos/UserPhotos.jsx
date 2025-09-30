import React from 'react';
import { useLoaderData } from 'react-router';
import PostDEtails from './postDetails/postDEtails';

const UserPhotos = () => {
    const userPhoto = useLoaderData()

    return (
        <div>
            <h1>This is Photos Users:{userPhoto.length}</h1>
            <div>
                {
                    userPhoto.map(photo => <PostDEtails key={photo.id} photo={photo}></PostDEtails>)
                }
            </div>

        </div>
    );
};

export default UserPhotos;