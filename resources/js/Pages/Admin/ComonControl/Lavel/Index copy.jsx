import Layout from "@/Layouts/Layout";
import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const {user,categories,subcategories,childcategories,subchildcategories,columns,flash,} = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        cat_id: "",
        subcat_id: "",
        childcat_id: "",
        subchildcat_id: "",
        column_name: [],
        add: "",
        edit: "",
        delete: "",
        submit: "",
        others: "",
        mandatory: "",
        mobile: "",
        status: "",
    });

    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };
    useEffect(() => {
        const $table = $('#example');
        if ($table.length) {
            try {
                console.log('Initializing DataTable...');
                const table = $table.DataTable();
                console.log('DataTable initialized successfully.');
                return () => {
                    table.destroy(true);
                    console.log('DataTable destroyed.');
                };
            } catch (error) {
                console.error('Error initializing DataTable:', error);
            }
        }
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("label.store"));
    };
    return (
        <Layout>
            <Head title="Lavel Configaration" />
            <div className="container">
                <div className="card bg-light mt-3 bg-transparent">
                    <div className="card-header">Lavel Configaration</div>
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="mb-3 col-md-6">
                                    <label>Category</label>
                                    <select
                                        name="cat_id"
                                        className="form-control"
                                        value={data.cat_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Category
                                        </option>
                                        {categories.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.cat_name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.cat_id && (
                                        <div className="text-danger">
                                            {errors.cat_id}
                                        </div>
                                    )}
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label>Sub Category</label>
                                    <select
                                        name="subcat_id"
                                        className="form-control"
                                        value={data.subcat_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Sub Category
                                        </option>
                                        {subcategories
                                            .filter(
                                                (item) =>
                                                    item.cat_id ===
                                                    parseInt(data.cat_id)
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
                                    {errors.subcat_id && (
                                        <div className="text-danger">
                                            {errors.subcat_id}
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
                                    >
                                        <option value="">
                                            Select Child Category
                                        </option>
                                        {childcategories
                                            .filter(
                                                (item) =>
                                                    item.subcat_id ===
                                                    parseInt(data.subcat_id)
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
                                        name="sub_childcat_id"
                                        className="form-control"
                                        value={data.sub_childcat_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Sub Child Category
                                        </option>
                                        {subchildcategories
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
                                    {errors.sub_childcat_id && (
                                        <div className="text-danger">
                                            {errors.sub_childcat_id}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div className="row">
                {/* Display Success Message */}
                {flash.success && (
                    <div className="alert alert-success">{flash.success}</div>
                )}
                <div className="table-responsive">
                    <form onSubmit={handleSubmit}>
                    <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Name</th>
                                <th>Visibility</th>
                                <th>Mandatory</th>
                                <th>Mobile</th>
                            </tr>
                        </thead>
                        <tbody>
                                {columns.map((column,index) => (
                                    <tr key={column}>
                                        <td>{index+1}</td>
                                        <td>{column}</td>
                                        <td>
                                            <div class="form-check form-switch">
                                            <input class="form-check-input form-switch" type="checkbox" role="switch" id="flexSwitchCheckDefault"/>
                                            </div>
                                        </td>
                                        <td>
                                            <div class="form-check form-switch">
                                            <input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault"/>
                                            </div>
                                        </td>
                                        <td>
                                            <div class="form-check form-switch">
                                            <input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault"/>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>

                        <div className="d-flex justify-content-center">
                            <button type="submit" className="btn btn-success">Save</button>
                        </div>
                    </form>
                </div>

            </div>
        </Layout>
    );
}
