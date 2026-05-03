import Layout from "@/Layouts/Layout";
import SelfLayout from "@/Layouts/SelfLayout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import SelfService from "@/Components/Employee/SelfService"
import EmployeeInfo from "@/Components/Employee/EmployeeInfo"
import ContactDetails from "@/Components/Employee/ContactDetails"
import WorkExperience from "@/Components/Employee/WorkExperince"
import FamilyInfo from "@/Components/Employee/FamilyInfo"
import Education from "@/Components/Employee/Education"
import Training from "@/Components/Employee/Training"
import BankDetails from "@/Components/Employee/BankDetails"
import Passport from "@/Components/Employee/Passport"
import Attachment from "@/Components/Employee/Attachment"
import OfficeItem from "@/Components/Employee/OfficeItem"
import Reporting from "@/Components/Employee/Reporting";
import Address from "@/Components/Employee/Address";
import Office from "@/Components/Employee/Office";

export default function Show() {
    const {flash, auth,users,employee,employee_id,employees, salutations,companies,religions, genders,attachments,bloods,maritals,nationalities,educations,exams,departments,emtypes,relations,emcategories,salarygrades,ctitles,designations,locations,subLocations,costs,currencies} = usePage().props;

    // employees.forEach(employee => {
    //     const emname = `${employee.first_name} ${employee.last_name}`;
    //     // console.log(emname);
    //   });
    // console.log(employee);
    return (
        <SelfLayout>
            <Head title="Self Info" />
            {flash.success && (<div className="alert alert-success mt-2">{flash.success}</div>)}

            <div className="row d-flex">
                <div className="col-md-9 d-none d-md-block">
                    <div className="row" id="tabs">
                        <div className="card">
                            <div className="card-body">
                                <ul className="nav nav-tabs mb-3">
                                    <li className="nav-item"><a href="#tab11" data-bs-toggle="tab" aria-expanded="false" className="nav-link active">General Information</a></li>
                                    <li className="nav-item"><a href="#tab22" data-bs-toggle="tab" aria-expanded="false" className="nav-link">Personal Address</a></li>
                                    <li className="nav-item"><a href="#tab33" data-bs-toggle="tab" aria-expanded="false" className="nav-link">Official Contact</a></li>
                                    <li className="nav-item"><a href="#tab44" data-bs-toggle="tab" aria-expanded="false" className="nav-link">Documents</a></li>
                                </ul>

                                <div className="tab-content">
                                    <div className="tab-pane active" id="tab11">
                                        <EmployeeInfo salutations={salutations} companies={companies} religions={religions}  genders={genders} bloods={bloods} maritals={maritals} nationalities={nationalities}></EmployeeInfo>
                                    </div>
                                    <div className="tab-pane" id="tab22">
                                        <Address></Address>
                                    </div>
                                    <div className="tab-pane" id="tab33">
                                        <Office></Office>
                                    </div>
                                    <div className="tab-pane" id="tab44">
                                        <Attachment attachments={attachments}></Attachment>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="second_row">
                        <div className="accordion " id="accordionExample">
                            {/* Work Experience */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self1" aria-expanded="false" aria-controls="self1">
                                    Work Experience Details
                                </button>
                                </h2>
                                <div id="self1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <WorkExperience></WorkExperience>
                                    </div>
                                </div>
                            </div>
                            {/* Family Information */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self2" aria-expanded="false" aria-controls="self2">
                                    Family Information
                                </button>
                                </h2>
                                <div id="self2" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <FamilyInfo genders={genders} relations={relations}></FamilyInfo>
                                    </div>
                                </div>
                            </div>
                            {/* Education */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self3" aria-expanded="false" aria-controls="self3">
                                    Educational Qualification
                                </button>
                                </h2>
                                <div id="self3" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                    <Education educations={educations} exams={exams}></Education>
                                    </div>
                                </div>
                            </div>
                            {/* Training */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self4" aria-expanded="false" aria-controls="self4">
                                    Training Attended
                                </button>
                                </h2>
                                <div id="self4" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <Training></Training>
                                    </div>
                                </div>
                            </div>
                            {/* Bank Details */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self5" aria-expanded="false" aria-controls="self5">
                                Bank Details
                                </button>
                                </h2>
                                <div id="self5" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        {/* <BankDetails></BankDetails> */}
                                    </div>
                                </div>
                            </div>
                            {/* Passport */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self6" aria-expanded="false" aria-controls="self6">
                                Passport and Other Articles
                                </button>
                                </h2>
                                <div id="self6" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <Passport attachments={attachments}></Passport>
                                    </div>
                                </div>
                            </div>
                            {/* Attachment */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self7" aria-expanded="false" aria-controls="self7">
                                Attachments
                                </button>
                                </h2>
                                <div id="self7" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                    <Attachment attachments={attachments}></Attachment>
                                    </div>
                                </div>
                            </div>
                            {/* Office Item */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self8" aria-expanded="false" aria-controls="self8">
                                Office Items Issued
                                </button>
                                </h2>
                                <div id="self8" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                    <OfficeItem></OfficeItem>
                                    </div>
                                </div>
                            </div>
                            {/* Reporting Hierarchy */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self9" aria-expanded="false" aria-controls="self9">
                                Reporting Hierarchy
                                </button>
                                </h2>
                                <div id="self9" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        {/* <Reporting employees={employees}></Reporting> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 d-none d-md-block" id="selffull">
                    {/* <SelfService nationalities={nationalities} religions={religions} bloods={bloods}></SelfService> */}
                </div>
            </div>
            {/* This layout will only be visible on smaller screens */}
            <div className="row d-block d-md-none">
                <div className="col-12 pb-2" id="selfservice">
                    {/* <SelfService nationalities={nationalities} religions={religions} bloods={bloods}></SelfService> */}
                </div>
                <div className="col-12">
                    <div className="row" id="tabs">
                        <div className="card">
                            <div className="card-body">
                                <ul className="nav nav-tabs mb-3">
                                    <li className="nav-item"><a href="#tab1" data-bs-toggle="tab" aria-expanded="false" className="nav-link active">General Information</a></li>
                                    <li className="nav-item"><a href="#tab2" data-bs-toggle="tab" aria-expanded="false" className="nav-link">Personal Address</a></li>
                                    <li className="nav-item"><a href="#tab3" data-bs-toggle="tab" aria-expanded="false" className="nav-link">Official Contact</a></li>
                                    <li className="nav-item"><a href="#tab4" data-bs-toggle="tab" aria-expanded="false" className="nav-link">Documents</a></li>
                                </ul>

                                <div className="tab-content">
                                    <div className="tab-pane active" id="tab1">
                                        <EmployeeInfo salutations={salutations} companies={companies} religions={religions}  genders={genders} bloods={bloods} maritals={maritals} nationalities={nationalities}></EmployeeInfo>
                                    </div>
                                    <div className="tab-pane" id="tab2">
                                        <ContactDetails></ContactDetails>
                                    </div>
                                    <div className="tab-pane" id="tab3">
                                        <ContactDetails></ContactDetails>
                                    </div>
                                    <div className="tab-pane" id="tab4">
                                        <Attachment attachments={attachments}></Attachment>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="second_row">
                        <div className="accordion " id="accordionExample">
                            {/* Work Experience */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self1" aria-expanded="false" aria-controls="self1">
                                    Work Experience Details
                                </button>
                                </h2>
                                <div id="self1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <WorkExperience></WorkExperience>
                                    </div>
                                </div>
                            </div>
                            {/* Family Information */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self2" aria-expanded="false" aria-controls="self2">
                                    Family Information
                                </button>
                                </h2>
                                <div id="self2" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <FamilyInfo genders={genders} relations={relations}></FamilyInfo>
                                    </div>
                                </div>
                            </div>
                            {/* Education */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self3" aria-expanded="false" aria-controls="self3">
                                    Educational Qualification
                                </button>
                                </h2>
                                <div id="self3" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                    <Education educations={educations} exams={exams}></Education>
                                    </div>
                                </div>
                            </div>
                            {/* Training */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self4" aria-expanded="false" aria-controls="self4">
                                    Training Attended
                                </button>
                                </h2>
                                <div id="self4" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <Training></Training>
                                    </div>
                                </div>
                            </div>
                            {/* Bank Details */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self5" aria-expanded="false" aria-controls="self5">
                                Bank Details
                                </button>
                                </h2>
                                <div id="self5" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        {/* <BankDetails></BankDetails> */}
                                    </div>
                                </div>
                            </div>
                            {/* Passport */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self6" aria-expanded="false" aria-controls="self6">
                                Passport and Other Articles
                                </button>
                                </h2>
                                <div id="self6" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <Passport attachments={attachments}></Passport>
                                    </div>
                                </div>
                            </div>
                            {/* Attachment */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self7" aria-expanded="false" aria-controls="self7">
                                Attachments
                                </button>
                                </h2>
                                <div id="self7" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                    <Attachment attachments={attachments}></Attachment>
                                    </div>
                                </div>
                            </div>
                            {/* Office Item */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self8" aria-expanded="false" aria-controls="self8">
                                Office Items Issued
                                </button>
                                </h2>
                                <div id="self8" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                    <OfficeItem></OfficeItem>
                                    </div>
                                </div>
                            </div>
                            {/* Reporting Hierarchy */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#self9" aria-expanded="false" aria-controls="self9">
                                Reporting Hierarchy
                                </button>
                                </h2>
                                <div id="self9" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        {/* <Reporting employees={employees}></Reporting> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SelfLayout>
    );
}
