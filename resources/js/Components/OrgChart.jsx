import React from "react";
import { Link } from "@inertiajs/inertia-react";

const ProfileCard = ({ name, position, users, soloUser }) => {
    return (
        <div className="card p-2 rounded-4 w-25 border border-secondary">
            <div className="d-flex ms-auto">
                <div className='me-2'>
                    <span className="badge bg-info p-1 rounded-3">
                        <i className="fa fa-users"></i> {users}
                    </span>
                </div>
                <div>
                    <span className="badge bg-secondary p-1 rounded-3">
                        <i className="fa fa-user"></i> {soloUser}
                    </span>
                </div>
            </div>
            <div className='d-flex mt-2'>
                <div className="me-2">
                    <img
                        src="https://dummyimage.com/100x100/000/fff"
                        alt="Profile"
                        className="rounded-circle"
                        width="50"
                        height="50"
                    />
                </div>
                <div className="text-start">
                    <p className='mb-1'><strong>{name}</strong></p>
                    <p>{position}</p>
                </div>
            </div>
            <hr className='mt-1 mb-1' />
            <div className='text-end me-2'>
                <Link href="#" className="text-primary">Profile</Link>
            </div>
        </div>
    );
};

export default ProfileCard;
