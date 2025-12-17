import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../services/operations/auth'

export const Nav = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, token } = useSelector((state) => state.user);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login"); // redirect explicitly to login page
    };

    return (
        <div className='flex justify-between p-5 border-b border-gray-800'>
            <div>EMS</div>
            <div>
                {token ? (
                    <div className="flex items-center gap-4">
                        <span>{user?.name}</span>
                        <button
                            onClick={handleLogout}
                            className="text-yellow-50 hover:text-yellow-400 transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex gap-4">
                        <Link to="/login" className="hover:text-yellow-50 transition-colors">
                            Login
                        </Link>
                        <Link to="/signup" className="hover:text-yellow-50 transition-colors">
                            Signup
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
