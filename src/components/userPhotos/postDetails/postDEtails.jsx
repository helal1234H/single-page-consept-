import React from 'react';
import { Link, Links, useNavigate } from 'react-router';

const PostDEtails = ({ photo }) => {
    const { id, title,
    } = photo


    const navigate = useNavigate()
    const clickHandalar = () => {
        path: '/'
        navigate()

    }
    return (
        <div>
            <div className='border-2 border-fuchsia-400'>
                <p>{title}</p>

                <Link to={`/photo/${id}`}>
                    <button className='border-red-100'>Click Now</button></Link>
                <button onClick={clickHandalar}>Home</button>

            </div>

        </div>
    );
};

export default PostDEtails;