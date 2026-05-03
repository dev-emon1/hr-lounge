import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Layout from '@/Layouts/Layout';
import CompanyProfile from '@/Pages/Admin/ComProfile/CompanyProfile';
import Help from '@/Pages/Help/Help';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import React from 'react';

export default function Edit() {
    const { cdef } = usePage().props;
    // console.log(cdef)
    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        id: cdef.id || '',
        label_name: cdef.label_name || '',
        _method: 'put',
    });

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.value;
        setData(key, value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('companydef.update', cdef.id));
    };

    return (
        <CompanyProfile>
            <Head title="Edit Company Defination" ></Head>
            <div className="row">
                <div className="col-md-8 m-auto">
                    <div className="d-flex align-items-center" id="title">
                        <h1 className="h2">Edit Company Defination</h1>
                        <Help/>
                        {/* <div className="d-flex ms-auto align-items-center">
                            <div className="mx-4" id="btnindex">
                                <Link
                                    href={route("companydef.create")}
                                    className="btn btn-primary"
                                >
                                    <i className="fa-solid fa-square-plus"></i>
                                </Link>
                                <Link
                                    href={route("companydef.trash")}
                                    className="btn btn-secondary"
                                >
                                <i className="fa-solid fa-recycle"></i>
                                </Link>
                            </div>
                        </div> */}

                    </div>
                    <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className='m-3'>
                            <label htmlFor="">Label</label>
                            <input
                                type="text"
                                name="id"
                                value={data.id}
                                onChange={handleChange}
                                className='form-control'
                                disabled
                            />
                            {errors.id && <div className="text-danger">{errors.id}</div>}
                        </div>
                        <div className='m-3'>
                            <label htmlFor="">Label Name</label>
                            <input
                                type="text"
                                name="label_name"
                                value={data.label_name}
                                onChange={handleChange}
                                className='form-control'
                            />
                            {errors.label_name && <div className="text-danger">{errors.label_name}</div>}
                        </div>
                        <div className='m-3 text-center' id="btnindex">
                            <BackButton href={route("companydef.index")} />
                             <UpdateButton processing={processing} />
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </CompanyProfile>
    );
}
