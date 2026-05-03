import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Link, usePage, useForm, Head } from "@inertiajs/react";
import React from "react";

export default function ProfileManage() {
    const { user, flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        name: user.name || "",
        email: user.email || "",
        image: null,
        _method: 'put',
    });

    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("profile.update", user.id));
    };

    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Profile Manage" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title"> 
                    <h1 className="h2">Profile Manage</h1> 
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={data.email}
                                disabled
                            />
                            {errors.email && (
                                <div className="text-danger">
                                    {errors.email}
                                </div>
                            )}
                        </div>
                        <div className="mb-3">
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={data.name}
                                onChange={handleChange}
                            />
                            {errors.name && (
                                <div className="text-danger">{errors.name}</div>
                            )}
                        </div>
                        <div className="mb-3">
                            <input
                                type="file"
                                name="image"
                                className="form-control"
                                onChange={handleChange}
                            />
                            {errors.image && (
                                <div className="text-danger">{errors.image}</div>
                            )}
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
