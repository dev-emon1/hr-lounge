import Layout from "@/Layouts/Layout";
import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import Toaster from "@/Components/Toaster";
// import SubmitButton from "@/Components/Button/SubmitButton";
export default function Index() {
    const { user, columns, flash } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        column_name: columns,
        mandatory: {},
        mobile: {},
        status: {},
    });

    useEffect(() => {
        const $table = $('#example');
        let table;
        if ($table.length) {
            try {
                console.log('Initializing DataTable...');
                table = $table.DataTable();
                console.log('DataTable initialized successfully.');
            } catch (error) {
                console.error('Error initializing DataTable:', error);
            }
        }

        return () => {
            if (table) {
                table.destroy(true);
                console.log('DataTable destroyed.');
            }
        };
    }, []);

    const handleCheckboxChange = (index, field) => {
        setData(prevData => ({
            ...prevData,
            [field]: {
                ...prevData[field],
                [index]: !prevData[field][index],
            }
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const jsonData = JSON.stringify({
            column_name: data.column_name,
            mandatory: data.mandatory,
            mobile: data.mobile,
            status: data.status,
        });

        post(route("label.store"), {
            data: jsonData,
        });
        // post(route("label.store"), {
        //     data: { data: jsonData }, // Ensure this matches the expected format
        // });
    };

    return (
        <Layout>
             <Toaster message={flash.success} type={flash.type} />
            <Head title="Label Configuration" />
            <div className="row">
                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Label Configuration</h1>
                    {/* <Help catId={catId} /> */}
                </div>
                <div className="table-responsive">
                    <form onSubmit={handleSubmit}>
                        <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                            <thead>
                                <tr>
                                    <th>SL NO.</th>
                                    <th>Name</th>
                                    <th>Visibility</th>
                                    <th>Mandatory</th>
                                    <th>Mobile</th>
                                </tr>
                            </thead>
                            <tbody>
                                {columns.map((column, index) => (
                                    <tr key={column}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <input type="text" value={column} name="column_name[]" disabled id="inputcolumn"/>
                                        </td>
                                        <td>
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                role="switch"
                                                name={`status[${index}]`}
                                                checked={data.status[index] || false}
                                                onChange={() => handleCheckboxChange(index, 'status')}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                role="switch"
                                                name={`mandatory[${index}]`}
                                                checked={data.mandatory[index] || false}
                                                onChange={() => handleCheckboxChange(index, 'mandatory')}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                role="switch"
                                                name={`mobile[${index}]`}
                                                checked={data.mobile[index] || false}
                                                onChange={() => handleCheckboxChange(index, 'mobile')}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="d-flex justify-content-center">
                            <button type="submit" className="btn btn-success" disabled={processing}>{processing ? "Saving..." : "Save"}</button>
                            {/* <SubmitButton processing={processing} /> */}
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
