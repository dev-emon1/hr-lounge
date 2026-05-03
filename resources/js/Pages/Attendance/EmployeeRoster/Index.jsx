import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
// const daysOfWeek = [
//     { id: "1", name: "Monday" },
//     { id: "2", name: "Tuesday" },
//     { id: "3", name: "Wednesday" },
//     { id: "4", name: "Thursday" },
//     { id: "5", name: "Friday" },
//     { id: "6", name: "Saturday" },
//     { id: "7", name: "Sunday" }
// ];
export default function Index() {
//     const { user, shifts, flash } = usePage().props;
//     const { delete: deletedata } = useForm();
// console.log(shifts);

//     const handleDelete = (id) => {
//         if (window.confirm("Do you want to Delete?")) {
//             deletedata(route("shift.destroy", { shift: id }));
//         }
//     };
    return (
        <Layout>
            <Head title="Shift"></Head>
            <div className="row m-auto">

                <div className="table-responsive">
                    {/* Display Success Message */}
                    {flash.success && (
                        <div className="alert alert-success">
                            {flash.success}
                        </div>
                    )}
                    <form action="">
                        <div className="row">
                            <div className="form-group">
                                <label for="name">Name</label>
                                <select name="" id="">
                                    <option value="">Select</option>
                                    {/* {shifts.map((shift, index) => (
                                        <option key={index} value={shift.id}>
                                            {shift.name}
                                        </option>
                                    ))} */}
                                </select>
                            </div>
                            <div className="form-group">
                                <label for="name">Name</label>
                                <select name="" id="">
                                    <option value="">Select</option>
                                    {/* {shifts.map((shift, index) => (
                                        <option key={index} value={shift.id}>
                                            {shift.name}
                                        </option>
                                    ))} */}
                                </select>
                            </div>
                            <div className="form-group">
                                <label for="name">Name</label>
                                <select name="" id="">
                                    <option value="">Select</option>
                                    {/* {shifts.map((shift, index) => (
                                        <option key={index} value={shift.id}>
                                            {shift.name}
                                        </option>
                                    ))} */}
                                </select>
                            </div>
                            <div className="form-group">
                                <label for="name">Name</label>
                                <select name="" id="">
                                    <option value="">Select</option>
                                    {/* {shifts.map((shift, index) => (
                                        <option key={index} value={shift.id}>
                                            {shift.name}
                                        </option>
                                    ))} */}
                                </select>
                            </div>

                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
