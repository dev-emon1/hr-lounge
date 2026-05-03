import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Layout from '@/Layouts/Layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import React, { useEffect } from 'react';

export default function Edit() {
    const { permission, errors } = usePage().props;
    const { data, setData, put, processing } = useForm({
        name: permission.name || '',
    });

    useEffect(() => {
        setData('name', permission.name || '');
    }, [permission]);

    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('permissions.update', { id: permission.id }));
    };

    return (
        <Layout>
            <Head title="Edit Permission" ></Head>
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title"> 
                    <h1 className="h2">Add Permission</h1> 
                </div>
                {Object.keys(errors).length > 0 && (
                    <div className="alert alert-danger">
                        <strong>Whoops!</strong> There were some problems with your input.<br /><br />
                        <ul>
                            {Object.values(errors).map((error, index) => (
                                <li key={index}>{error}</li>
                            ))}
                        </ul>
                    </div>
                )}
            <div className="form_submission p-2">
                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="row justify-content-center">
                        <div className="form-group pb-2">
                            <label className="my-2">Name:</label>
                            <input
                                type="text"
                                name="name"
                                value={data.name}
                                onChange={handleChange}
                                className="form-control"
                            />
                            {errors.name && <span className="text-danger">{errors.name}</span>}
                        </div>

                        <div className="col-xs-12 mt-3 mb-3 text-center" id="btnindex">
                            <BackButton href={route("permissions.index")} />
                            <UpdateButton processing={processing} />
                        </div>
                    </div>
                </form>
                </div>
            </div>
        </Layout>
    );
}
