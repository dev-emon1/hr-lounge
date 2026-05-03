import Layout from "@/Layouts/Layout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import ShortInfo from "@/Components/Employee/ShortInfo";
import EmployeeInfo from "@/Components/Employee/EmployeeInfo";
import LocalInfo from "@/Components/Employee/LocalInfo";
import EmployeeDetails from "@/Components/Employee/EmployeeDetails";
import Workstation from "@/Components/Employee/Workstation";
import ContactDetails from "@/Components/Employee/ContactDetails";
import WorkExperience from "@/Components/Employee/WorkExperince";
import FamilyInfo from "@/Components/Employee/FamilyInfo";
import Education from "@/Components/Employee/Education";
import Training from "@/Components/Employee/Training";
import BankDetails from "@/Components/Employee/BankDetails";
import Passport from "@/Components/Employee/Passport";
import Attachment from "@/Components/Employee/Attachment";
import OfficeItem from "@/Components/Employee/OfficeItem";
import Reporting from "@/Components/Employee/Reporting";
import Certification from "@/Components/Employee/Certification";
import PrintButton from "@/Components/Button/PrintButton";
import SelfLayout from "@/Layouts/SelfLayout";

export default function Index() {
    const {
        flash,
        user,
        users,
        employee,
        employee_id,
        employees,
        salutations,
        companies,
        religions,
        genders,
        attachments,
        bloods,
        maritals,
        nationalities,
        educations,
        exams,
        departments,
        emtypes,
        relations,
        emcategories,
        salarygrades,
        ctitles,
        designations,
        locations,
        subLocations,
        costs,
        currencies,
        definitions,
    } = usePage().props;

    const [activeTab, setActiveTab] = useState("#tab1"); // State for active tab

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };
    return (
        <SelfLayout>
            <Head title="Employee Information" />
            <ShortInfo
                user={user}
                users={users}
                employee={employee}
                designations={designations}
            ></ShortInfo>
            <div className="row" id="tabs">
                <div className="card">
                    <div className="card-body">
                        <ul className="nav nav-tabs mb-2">
                            <li className="nav-item">
                                <a
                                    href="#tab1"
                                    data-bs-toggle="tab"
                                    aria-expanded="false"
                                    className={`nav-link ${
                                        activeTab === "#tab1" ? "active" : ""
                                    }`}
                                    onClick={() => handleTabClick("#tab1")}
                                >
                                    Employee Information
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    href="#tab2"
                                    data-bs-toggle="tab"
                                    aria-expanded="false"
                                    className={`nav-link ${
                                        activeTab === "#tab2" ? "active" : ""
                                    }`}
                                    onClick={() => handleTabClick("#tab2")}
                                >
                                    Local Information
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    href="#tab5"
                                    data-bs-toggle="tab"
                                    aria-expanded="false"
                                    className={`nav-link ${
                                        activeTab === "#tab5" ? "active" : ""
                                    }`}
                                    onClick={() => handleTabClick("#tab5")}
                                >
                                    Contact Details
                                </a>
                            </li>
                            <li className="nav-item">
                                <a
                                    href="#tab6"
                                    data-bs-toggle="tab"
                                    aria-expanded="false"
                                    className={`nav-link ${
                                        activeTab === "#tab6" ? "active" : ""
                                    }`}
                                    onClick={() => handleTabClick("#tab6")}
                                >
                                    Other Details
                                </a>
                            </li>
                        </ul>

                        <div className="tab-content">
                            <div className="tab-pane active" id="tab1">
                                <EmployeeInfo
                                    salutations={salutations}
                                    companies={companies}
                                    religions={religions}
                                    genders={genders}
                                    bloods={bloods}
                                    maritals={maritals}
                                    nationalities={nationalities}
                                ></EmployeeInfo>
                            </div>
                            <div className="tab-pane" id="tab2">
                                <LocalInfo></LocalInfo>
                            </div>
                            <div className="tab-pane" id="tab5">
                                <ContactDetails></ContactDetails>
                            </div>
                            <div className="tab-pane" id="tab6">
                                <div className="row">
                                    <div className="col-md-6 d-flex">
                                        <div className="col-md-4">
                                            <p>Uniform Size</p>
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                {employee.nick_name
                                                    ? employee.nick_name
                                                    : "N/A"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row" id="second_row">
                <div className="accordion " id="accordionExample">
                    {activeTab === "#tab1" && (
                        <>
                            {/* Work Experience */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapse6"
                                        aria-expanded="false"
                                        aria-controls="collapse6"
                                    >
                                        Work Experience Details
                                    </button>
                                </h2>
                                <div
                                    id="collapse6"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <WorkExperience></WorkExperience>
                                    </div>
                                </div>
                            </div>
                            {/* Family Information */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapse7"
                                        aria-expanded="false"
                                        aria-controls="collapse7"
                                    >
                                        Family Information
                                    </button>
                                </h2>
                                <div
                                    id="collapse7"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <FamilyInfo
                                            genders={genders}
                                            relations={relations}
                                        ></FamilyInfo>
                                    </div>
                                </div>
                            </div>
                            {/* Education */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapse8"
                                        aria-expanded="false"
                                        aria-controls="collapse8"
                                    >
                                        Educational Qualification
                                    </button>
                                </h2>
                                <div
                                    id="collapse8"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <Education
                                            educations={educations}
                                            exams={exams}
                                        ></Education>
                                    </div>
                                </div>
                            </div>
                            {/* Training */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapse88"
                                        aria-expanded="false"
                                        aria-controls="collapse88"
                                    >
                                        Training Attended
                                    </button>
                                </h2>
                                <div
                                    id="collapse88"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <Training></Training>
                                    </div>
                                </div>
                            </div>
                            {/* Passport */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapse10"
                                        aria-expanded="false"
                                        aria-controls="collapse10"
                                    >
                                        Passport and Other Articles
                                    </button>
                                </h2>
                                <div
                                    id="collapse10"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <Passport
                                            attachments={attachments}
                                        ></Passport>
                                    </div>
                                </div>
                            </div>
                            {/* Attachment */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#collapse11"
                                        aria-expanded="false"
                                        aria-controls="collapse11"
                                    >
                                        Attachments
                                    </button>
                                </h2>
                                <div
                                    id="collapse11"
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <Attachment
                                            attachments={attachments}
                                        ></Attachment>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </SelfLayout>
    );
}
