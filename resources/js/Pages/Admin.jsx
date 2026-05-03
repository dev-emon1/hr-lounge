import React, { useState, useEffect } from "react";
import Layout from "@/Layouts/Layout";
import { Head, usePage } from "@inertiajs/react";
import AreaChart from "@/Components/Charts/AreaChart"
import LineChart from "@/Components/Charts/LineChart"
import MixedChart from "@/Components/Charts/MixedChart"
import LogarithmicChart from "@/Components/Charts/LogarithmicChart"
import RadialBarChart from "@/Components/Charts/RadialBarChart"
import RadialBarChart2 from "@/Components/Charts/RadialBarChart2"
import Toaster from "@/Components/Toaster";

export default function Admin() {
    const { translations,totalemplyees,todayattendance,todayabsent,totalworkstation,totaldepartment,totalshift,flash } = usePage().props;
    // console.log(flash.success);
    

    return (
        <Layout>
            <Head title="Admin Dashboard" />
            {/* <div className="row text-center p-4 w-50 m-auto">
                <h2>{translations.title}</h2>
            </div> */}
            <Toaster message={flash.success} type={flash.type} />
            <div className="row">
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-primary">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Total Employees</p>
                                    <p className="mt-3 fw-bold">{totalemplyees}</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span id="card_icon" className="bg-primary">
                                        <i className="mdi mdi-account-group" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-success">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Today Attandance</p>
                                    <p className="mt-3 fw-bold">{todayattendance}</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span id="card_icon" className="bg-success">
                                    <i className="fa-solid fa-user-check"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-warning">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Today Absent</p>
                                    <p className="mt-3 fw-bold">{todayabsent}</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span id="card_icon" className="bg-warning">
                                    <i className="fa-solid fa-user-slash"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-danger">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Leave Applications</p>
                                    <p className="mt-3 fw-bold">0</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span
                                        id="card_icon"
                                        className="bg-danger"
                                    >
                                        <i className="fa-solid fa-folder-closed"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-danger">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Panding Applications</p>
                                    <p className="mt-3 fw-bold">0</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span id="card_icon" className="bg-danger">
                                    <i className="fa-solid fa-file-circle-exclamation"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-warning">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Total Workstations</p>
                                    <p className="mt-3 fw-bold">{totalworkstation}</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span id="card_icon" className="bg-warning">
                                    <i className="fa-solid fa-map-location"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-success">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Total Departments</p>
                                    <p className="mt-3 fw-bold">{totaldepartment}</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span id="card_icon" className="bg-success">
                                    <i className="fa-solid fa-table-cells-row-unlock"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-3" id="admin_card">
                    <div className="card border-primary">
                        <div className="card-body">
                            <div className="d-flex justify-content-between">
                                <div id="card_content">
                                    <p>Total Shifts</p>
                                    <p className="mt-3 fw-bold">{totalshift}</p>
                                </div>
                                <div className="text-white" id="card_icon">
                                    <span id="card_icon" className="bg-primary">
                                    <i className="fa-regular fa-rectangle-list"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-header">
                            <h4 className="card-title mb-0">
                                Area Chart
                            </h4>
                        </div>
                        <div className="card-body">
                            <div dir="ltr">
                                <AreaChart></AreaChart>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-header">
                            <h4 className="card-title mb-0">
                                Radial Chart
                            </h4>
                        </div>
                        <div className="card-body">
                            <div dir="ltr">
                               
                                <RadialBarChart2></RadialBarChart2>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-header">
                            <h4 className="card-title mb-0">
                                Line Chart
                            </h4>
                        </div>
                        <div className="card-body">
                            <div dir="ltr">
                                <LineChart></LineChart>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-header">
                            <h4 className="card-title mb-0">
                                Mixed Chart
                            </h4>
                        </div>
                        <div className="card-body">
                            <div dir="ltr">
                                <MixedChart></MixedChart>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-header">
                            <h4 className="card-title mb-0">
                                Radial Chart
                            </h4>
                        </div>
                        <div className="card-body">
                            <div dir="ltr">
                                <RadialBarChart></RadialBarChart>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-header">
                            <h4 className="card-title mb-0">
                             Logarithmic Chart
                            </h4>
                        </div>
                        <div className="card-body">
                            <div dir="ltr">
                            <LogarithmicChart></LogarithmicChart>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
