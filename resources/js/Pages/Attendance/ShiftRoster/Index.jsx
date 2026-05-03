import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
const daysOfWeek = [
    { id: "1", name: "Monday" },
    { id: "2", name: "Tuesday" },
    { id: "3", name: "Wednesday" },
    { id: "4", name: "Thursday" },
    { id: "5", name: "Friday" },
    { id: "6", name: "Saturday" },
    { id: "7", name: "Sunday" }
];
export default function Index() {
    const { user, shifts, flash } = usePage().props;
    const { delete: deletedata } = useForm();
console.log(shifts);

    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("shift.destroy", { shift: id }));
        }
    };
    return (
        <Layout>
            <Head title="Shift"></Head>
            <div className="row m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Shift</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            <Link
                                href={route("shift.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link>
                            <Link
                                href={route("shift.trash")}
                                className="btn btn-secondary"
                            >
                                <i className="fa-solid fa-recycle"></i>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    {/* Display Success Message */}
                    {flash.success && (
                        <div className="alert alert-success">
                            {flash.success}
                        </div>
                    )}
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Shift Name</th>
                                <th>Abbreviation</th>
                                <th>In Time</th>
                                <th>Out Time</th>
                                <th>Earliest Arrival</th>
                                <th>Letest Depature</th>
                                <th>Off Days</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                        {shifts.length > 0 ? (
                                shifts.map((data, index) => {
                                    const offDaysArray = data.off_day ? data.off_day.split(",") : [];
                                    return (
                                        <tr key={data.id}>
                                            <td>{index + 1}</td>
                                            <td>{data.shift_name}</td>
                                            <td>{data.abbreviation}</td>
                                            <td>{data.start_time}</td>
                                            <td>{data.end_time}</td>
                                            <td>{data.start_margin}</td>
                                            <td>{data.end_margin}</td>

                                            {/* Map off_days to corresponding day names */}
                                            <td>
                                                {offDaysArray.map(dayId => {
                                                    const day = daysOfWeek.find(d => d.id === dayId);
                                                    return day ? day.name : dayId;
                                                }).join(",")}
                                                
                                            </td>

                                            <td id="btnindex">
                                                <Link
                                                    href={route("shift.show", { shift: data.id })}
                                                    className="btn btn-info"
                                                >
                                                    <i className="fa-solid fa-eye"></i>
                                                </Link>

                                                <Link
                                                    href={route("shift.edit", { shift: data.id })}
                                                    className="btn btn-info"
                                                >
                                                    <i className="fa-solid fa-pen-to-square"></i>
                                                </Link>

                                                <button
                                                    onClick={() => handleDelete(data.id)}
                                                    className="btn btn-warning"
                                                >
                                                    <i className="fa-solid fa-trash-can-arrow-up"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="9">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
