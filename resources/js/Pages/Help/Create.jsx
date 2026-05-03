import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import QuillEditor from "@/Components/Editor/QuillEditor";
import TinymceEditor from "@/Components/Editor/TinymceEditor";
import CkEditor from "@/Components/Editor/CKEditorComponent";

export default function Create() {
    const { user, cats, subcats, childcat, subchildcat } = usePage().props;

    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        category_id: "",
        subcategory_id: "",
        childcat_id: "",
        subchildcat_id: "",
        description: "",
        status: "",
    });
    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.value;
        setData(key, value);
        if (value === "category_id") {
            setData("subcategory_id", "");
            setData("childcat_id", "");
            setData("subchildcat_id", "");
        }

        if (value === "subcategory_id") {
            setData("childcat_id", "");
            setData("subchildcat_id", "");
        }

        if (value === "childcat_id") {
            setData("subchildcat_id", "");
        }
    };
    const handleDescriptionChange = (value) => {
        setData("description", value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(data);
        post(route("help.store"));
    };

    return (
        <Layout>
            <Head title="Add Help"></Head>
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Add Help</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label>Category</label>
                                <select
                                    name="category_id"
                                    className="form-control"
                                    value={data.category_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Category</option>
                                    {cats.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.cat_name}
                                        </option>
                                    ))}
                                </select>
                                {errors.category_id && (
                                    <div className="text-danger">
                                        {errors.category_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Sub Category</label>
                                <select
                                    name="subcategory_id"
                                    className="form-control"
                                    value={data.subcategory_id}
                                    onChange={handleChange}
                                    disabled={!data.category_id}
                                >
                                    <option value="">
                                        Select Sub Category
                                    </option>
                                    {subcats
                                        .filter(
                                            (item) =>
                                                item.cat_id ===
                                                parseInt(data.category_id)
                                        )
                                        .map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.sub_cat_name}
                                            </option>
                                        ))}
                                </select>
                                {errors.subcategory_id && (
                                    <div className="text-danger">
                                        {errors.subcategory_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Child Category</label>
                                <select
                                    name="childcat_id"
                                    className="form-control"
                                    value={data.childcat_id}
                                    onChange={handleChange}
                                    disabled={!data.subcategory_id}
                                >
                                    <option value="">
                                        Select Child Category
                                    </option>
                                    {childcat
                                        .filter(
                                            (item) =>
                                                item.subcat_id ===
                                                parseInt(data.subcategory_id)
                                        )
                                        .map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.child_cat_name}
                                            </option>
                                        ))}
                                </select>
                                {errors.childcat_id && (
                                    <div className="text-danger">
                                        {errors.childcat_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Sub Child Category</label>
                                <select
                                    name="subchildcat_id"
                                    className="form-control"
                                    value={data.subchildcat_id}
                                    onChange={handleChange}
                                    disabled={!data.childcat_id}
                                >
                                    <option value="">
                                        Select Sub Child Category
                                    </option>
                                    {subchildcat
                                        .filter(
                                            (item) =>
                                                item.childcat_id ===
                                                parseInt(data.childcat_id)
                                        )
                                        .map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.sub_child_cat_name}
                                            </option>
                                        ))}
                                </select>
                                {errors.subchildcat_id && (
                                    <div className="text-danger">
                                        {errors.subchildcat_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Description</label>
                                <TinymceEditor
                                    value={data.description}
                                    onChange={handleDescriptionChange}
                                />
                                {errors.description && (
                                    <div className="text-danger">
                                        {errors.description}
                                    </div>
                                )}
                            </div>

                            <div className="m-3 text-center" id="btnindex">
                                <BackButton href={route("help.index")} />
                                  <SubmitButton processing={processing} />                   
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
