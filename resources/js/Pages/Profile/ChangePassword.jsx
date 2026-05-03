import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Link, usePage, useForm, Head } from "@inertiajs/react";
import React from "react";

export default function ChangePassword() {
    const { user, flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        current_password: '',
        new_password: '',
        new_confirm_password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('change.passwordupdate'));
    };

    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Change Password" ></Head>
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title"> 
                    <h1 className="h2">Change Password</h1> 
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <input
                                type="password"
                                name="current_password"
                                className="form-control"
                                placeholder="Current Password"
                                value={data.current_password}
                                onChange={(e) => setData('current_password', e.target.value)}
                            />
                            {errors.current_password && <div className="text-danger">{errors.current_password}</div>}
                        </div>
                        <div className="mb-3">
                            <input
                                type="password"
                                name="new_password"
                                className="form-control"
                                placeholder="New Password"
                                value={data.new_password}
                                onChange={(e) => setData('new_password', e.target.value)}
                            />
                            {errors.new_password && <div className="text-danger">{errors.new_password}</div>}
                        </div>
                        <div className="mb-3">
                            <input
                                type="password"
                                name="new_confirm_password"
                                className="form-control"
                                placeholder="New Confirm Password"
                                value={data.new_confirm_password}
                                onChange={(e) => setData('new_confirm_password', e.target.value)}
                            />
                            {errors.new_confirm_password && <div className="text-danger">{errors.new_confirm_password}</div>}
                        </div>
                        <div className="mb-3 text-center" id="btnindex">
                            <BackButton href={route("dashboard")} />
                            <UpdateButton processing={processing} />
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
