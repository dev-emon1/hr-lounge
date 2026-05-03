import React, { useState } from "react";
import SuperAdmin from "./SuperAdmin";
import Admin from "./Admin";
import { Link, usePage } from "@inertiajs/react";
import User from "./User";

export default function Sidebar({isCollapsed }) {
    const {auth} = usePage().props
    // console.log('user_id:', user.type);
    // console.log("SB-isCollapsed:", isCollapsed);
    return (
        <div className={`leftside-menu ${isCollapsed ? "collapsed" : ""}`}>
            {/* Logo Light */}
            <Link href={route('dashboard')} className="logo logo-light">
                <span className="logo-lg">
                    <img src="/assets/images/logo.png" alt="logo" />
                </span>
                <span className="logo-sm">
                    <img src="/assets/images/logo.png" alt="small logo" />
                </span>
            </Link>
            {/* Logo Dark */}
            <Link href={route('dashboard')} className="logo logo-dark">
                <span className="logo-lg">
                    <img src="/assets/images/logo.png" alt="dark logo" />
                </span>
                <span className="logo-sm">
                    <img src="/assets/images/logo.png" alt="small logo" />
                </span>
            </Link>


            {/* Sidebar */}
            <div data-simplebar id="sidemenu" >
                {/* className="position-sticky overflow-auto" style={{ top: '0', maxHeight: '100vh' }} */}
                {/* <SuperAdmin/> */}
                {auth.user.type === 0 && (
                    <SuperAdmin />
                )}
                {auth.user.type === 1 && (
                    <Admin/>
                )}
                {auth.user.type === 2 && (
                    <User />
                )}
            </div>
        </div>
    );
}
