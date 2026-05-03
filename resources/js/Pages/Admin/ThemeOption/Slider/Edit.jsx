import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Edit(catId) {
    const { user, slider } = usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        subcat_id: "28",
        title: slider.title,
        description: slider.description,
        images: "", // New images
        status: "",
        _method: 'put',
    });

     // Handle input changes
     const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(data);
        post(route("slider.update",{id:slider.id}));
    };


    return (
        <Layout>
            <Head title="Edit Slider"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit Slider</h1>
                    <Help catId={catId} />
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <input type="hidden" name="subcat_id" value="28"/>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    className="form-control"
                                    placeholder="title"
                                    value={data.title}
                                    onChange={handleChange}
                                />
                                {errors.title && (
                                    <div className="text-danger">
                                        {errors.title}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    className="form-control"
                                    placeholder="description"
                                    value={data.description}
                                    onChange={handleChange}
                                >
                                </textarea>
                                {errors.description && (
                                    <div className="text-danger">
                                        {errors.description}
                                    </div>
                                )}
                            </div>

                            <div className="mb-3 col-md-12">
                                <label>Image</label>
                                <input
                                    type="file"
                                    name="image"
                                    className="form-control"
                                    onChange={handleChange}
                                />
                                {errors.image && (
                                    <div className="text-danger">
                                        {errors.image}
                                    </div>
                                )}
                            </div>

                            <div className="m-3 text-center" id="btnindex">
                                <BackButton href={route("slider.index")} />
                                   <UpdateButton processing={processing} />  
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
