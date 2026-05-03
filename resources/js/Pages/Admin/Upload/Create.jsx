import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create({ catId }) {
    const { user, attachments } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        cat_id: "6",
        attachment_id: "",
        comment: "",
        files: [],
    });

    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? Array.from(e.target.files) : e.target.value;
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create a FormData object to send the files
        const formData = new FormData();
        formData.append('cat_id', data.cat_id);
        formData.append('attachment_id', data.attachment_id);
        formData.append('comment', data.comment);

        data.files.forEach((file, index) => {
            formData.append(`files[${index}]`, file);
        });

        post(route("upload.store"), {
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    };

    return (
        <Layout>
            <Head title="Add Upload"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Add Upload</h1>
                    <Help catId={catId} />
                </div>
                    <form onSubmit={handleSubmit}>
                        <input type="hidden" name="cat_id" value="6" />
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label>Attachment Type</label>
                                <select
                                    name="attachment_id"
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Attachment Type</option>
                                    {attachments.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.attachment_id && (
                                    <div className="text-danger">
                                        {errors.attachment_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Files</label>
                                <input
                                    type="file"
                                    name="files"
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                    multiple
                                />
                                {errors.files && (
                                    <div className="text-danger">
                                        {errors.files}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Comment</label>
                                <textarea
                                    name="comment"
                                    className="form-control"
                                    placeholder="comment"
                                    value={data.comment}
                                    onChange={handleChange}
                                ></textarea>
                                {errors.comment && (
                                    <div className="text-danger">
                                        {errors.comment}
                                    </div>
                                )}
                            </div>
                            <div className="m-3 text-center" id="btnindex">
                                 <BackButton href={route("upload.index")} />
                                <SubmitButton processing={processing} /> 
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
