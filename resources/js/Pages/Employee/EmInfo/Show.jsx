import Layout from "@/Layouts/Layout";
import { Head, usePage } from "@inertiajs/react";
import EmployeeInfo from "@/Components/Employee/EmployeeInfo";
import ContactDetails from "@/Components/Employee/ContactDetails";
import WorkExperience from "@/Components/Employee/WorkExperince";
import FamilyInfo from "@/Components/Employee/FamilyInfo";
import Education from "@/Components/Employee/Education";
import Training from "@/Components/Employee/Training";
import Passport from "@/Components/Employee/Passport";
import Attachment from "@/Components/Employee/Attachment";
import OfficeItem from "@/Components/Employee/OfficeItem";
import DownloadButton from "@/Components/Button/DownloadButton";
import { useRef } from "react";


export default function Show() {
    const {
        flash,
        auth,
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
        countries,
        states,
        cities,
    } = usePage().props;

    const fullName = employee
        ? `${employee.first_name || ""} ${employee.last_name || ""}`.trim()
        : "";
    const preAddress = employee?.present_address
        ? JSON.parse(employee.present_address)
        : {};
    const perAddress = employee?.permanent_address
        ? JSON.parse(employee.permanent_address)
        : {};
    //Present Address
    const pre_country =
        countries.find((item) => item.id === parseInt(preAddress.country_id))
            ?.name || "N/A";
    const pre_state =
        states.find((item) => item.id === parseInt(preAddress.state_id))
            ?.name || "N/A";
    const pre_city =
        cities.find((item) => item.id === parseInt(preAddress.city_id))?.name ||
        "N/A";

    // Permanent Address
    const per_country =
        countries.find((item) => item.id === parseInt(perAddress.country_id))
            ?.name || "N/A";
    const per_state =
        states.find((item) => item.id === parseInt(perAddress.state_id))
            ?.name || "N/A";
    const per_city =
        cities.find((item) => item.id === parseInt(perAddress.city_id))?.name ||
        "N/A";

    const OfficeContact = employee?.official_contacts
        ? JSON.parse(employee.official_contacts)
        : {};

    const datas1 = employee?.work_experiences
        ? JSON.parse(employee.work_experiences)
        : {};
    const datas2 = employee?.dependent_details
        ? JSON.parse(employee.dependent_details)
        : {};
    const datas3 = employee?.emergency_details
        ? JSON.parse(employee.emergency_details)
        : {};
    const datas4 = employee?.nominee_details
        ? JSON.parse(employee.nominee_details)
        : {};
    const datas5 = employee?.edutactional_details
        ? JSON.parse(employee.edutactional_details)
        : {};
    const datas6 = employee?.traning_details
        ? JSON.parse(employee.traning_details)
        : {};
    const datas7 = employee?.bank_details
        ? JSON.parse(employee.bank_details)
        : {};
    const datas8 = employee?.passport_others
        ? JSON.parse(employee.passport_others)
        : {};
    const datas9 =
        employee && employee.attachments
            ? JSON.parse(employee.attachments)
            : [];
    const datas10 = employee?.office_items
        ? JSON.parse(employee.office_items)
        : {};

    const genderName = (id) => {
        const item = genders.find((item) => item.id === parseInt(id));
        return item ? item.name : "N/A";
    };
    const relationName = (id) => {
        const item = relations.find((item) => item.id === parseInt(id));
        return item ? item.name : "N/A";
    };
    const educationName = (id) => {
        const item = educations.find((item) => item.id === parseInt(id));
        return item ? item.name : "N/A";
    };
    const currency = (id) => {
        const item = currencies.find((item) => item.id === parseInt(id));
        return item ? item.name : "N/A";
    };
    const attachmentName = (id) => {
        const item = attachments.find((item) => item.id === parseInt(id));
        return item ? item.name : "N/A";
    };
    const origin = (id) => {
        const item = countries.find((item) => item.id === parseInt(id));
        return item ? item.name : "N/A";
    };
    const getUserNames = (ids) => {
        if (ids) {
            return users
                .filter((user) => ids.includes(user.id))
                .map((user) => user.name)
                .join(", ");
        } else {
            return "N/A";
        }
    };
    const printRef = useRef(null);
    return (
        <Layout>
            <Head title="Self Info" />
            {flash.success && (
                <div className="alert alert-success mt-2">{flash.success}</div>
            )}
            <div className="text-end p-2">
            <DownloadButton printRef={printRef} employee={employee.id} />
            </div>
            <div className="row d-flex">
                <div className="col-md-12 d-none d-md-block">
                    <div className="row">
                        <div className="card p-2">
                            <p className="h3 bg-light p-2 text-center">
                                General Information
                            </p>
                            <div className="row p-2">
                                <div className="col-md-6 d-flex">
                                    <div className="col-md-5">
                                        <p>
                                            <label>Salutation</label>
                                        </p>
                                        <p>
                                            <label>Full Name</label>
                                        </p>
                                        <p>
                                            <label>Religion</label>
                                        </p>
                                        <p>
                                            <label>Gender</label>
                                        </p>
                                        <p>
                                            <label>Age</label>
                                        </p>
                                        <p>
                                            <label>Date of Birth</label>
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.salutation
                                                ? employee.salutation.name
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {fullName ? fullName : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.religion
                                                ? employee.religion.name
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.gender
                                                ? employee.gender.name
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.age
                                                ? employee.age
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.date_of_birth}
                                        </p>
                                    </div>
                                </div>
                                <div className="col-md-6 d-flex">
                                    <div className="col-md-5">
                                        <p>
                                            <label>NID Number</label>
                                        </p>
                                        <p>
                                            <label>Nationality</label>
                                        </p>
                                        <p>
                                            <label>TIN Certificate</label>
                                        </p>
                                        <p>
                                            <label>Blood Group</label>
                                        </p>
                                        <p>
                                            <label>Marital Status</label>
                                        </p>
                                        <p>
                                            <label>Signature</label>
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.nid_number
                                                ? employee.nid_number
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.nationality
                                                ? employee.nationality.name
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.tin_no
                                                ? employee.tin_no
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.blood
                                                ? employee.blood.name
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {employee.marital
                                                ? employee.marital.name
                                                : "N/A"}
                                        </p>
                                        <p id="signature">
                                            <b className="px-2">:</b>
                                            <img
                                                src={
                                                    employee.signature
                                                        ? `/images/employee/signature/${employee.signature}`
                                                        : "N/A"
                                                }
                                                alt="signature"
                                            />
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <p className="h3 bg-light p-2 text-center">
                                Personal Address
                            </p>
                            <div className="row p-2">
                                <div className="col-md-6">
                                    <p className="addheading p-1 h5">
                                        Present Address
                                    </p>
                                    <div className="d-flex">
                                        <div className="col-md-5">
                                            <p>Country</p>
                                            <p>State</p>
                                            <p>City</p>
                                            <p>Zip Code</p>
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                <b className="px-2">:</b>
                                                {pre_country
                                                    ? pre_country
                                                    : "N/A"}
                                            </p>
                                            <p>
                                                <b className="px-2">:</b>
                                                {pre_state ? pre_state : "N/A"}
                                            </p>
                                            <p>
                                                <b className="px-2">:</b>
                                                {pre_city ? pre_city : "N/A"}
                                            </p>
                                            <p>
                                                <b className="px-2">:</b>
                                                {preAddress.pre_zip
                                                    ? preAddress.pre_zip
                                                    : "N/A"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <p className="addheading p-1 h5">
                                        Permanent Address
                                    </p>
                                    <div className="d-flex">
                                        <div className="col-md-5">
                                            <p>Country</p>
                                            <p>State</p>
                                            <p>City</p>
                                            <p>Zip Code</p>
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                <b className="px-2">:</b>
                                                {per_country
                                                    ? per_country
                                                    : "N/A"}
                                            </p>
                                            <p>
                                                <b className="px-2">:</b>
                                                {per_state ? per_state : "N/A"}
                                            </p>
                                            <p>
                                                <b className="px-2">:</b>
                                                {per_city ? per_city : "N/A"}
                                            </p>
                                            <p>
                                                <b className="px-2">:</b>
                                                {perAddress.per_zip
                                                    ? perAddress.per_zip
                                                    : "N/A"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p className="h3 bg-light p-2 text-center">
                                Official Contact
                            </p>
                            <div className="row p-2">
                                <div className="col-md-6 d-flex">
                                    <div className="col-md-5">
                                        <p>General Line</p>
                                        <p>Direct Line/Extention</p>
                                    </div>
                                    <div className="col-md-6">
                                        <p>
                                            <b className="px-2">:</b>
                                            {OfficeContact.generale_line
                                                ? OfficeContact.generale_line
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {OfficeContact.direct_line
                                                ? OfficeContact.direct_line
                                                : "N/A"}
                                        </p>
                                    </div>
                                </div>
                                <div className="col-md-6 d-flex">
                                    <div className="col-md-5">
                                        <p>Email</p>
                                        <p>Mobile</p>
                                    </div>
                                    <div className="col-md-6">
                                        <p>
                                            <b className="px-2">:</b>
                                            {OfficeContact.ofice_email
                                                ? OfficeContact.ofice_email
                                                : "N/A"}
                                        </p>
                                        <p>
                                            <b className="px-2">:</b>
                                            {OfficeContact.mobile
                                                ? OfficeContact.mobile
                                                : "N/A"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="second_row">
                        <div className="card">
                            {/* Work Experience */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">Work Experience</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Company Name</th>
                                            <th>Address</th>
                                            <th>Designation</th>
                                            <th>From Date</th>
                                            <th>To Date</th>
                                            <th>Department</th>
                                            <th>Salary</th>
                                            <th>Reason for Leaving</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas1.length > 0 ? (
                                            datas1.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.company_name}</td>
                                                    <td>
                                                        {item.company_address}
                                                    </td>
                                                    <td>{item.designation}</td>
                                                    <td>{item.from_date}</td>
                                                    <td>{item.to_date}</td>
                                                    <td>{item.department}</td>
                                                    <td>{item.salary}</td>
                                                    <td>{item.reason}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="8">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Family Info */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center"> Family Information</p>
                                <p className="h4"> Dependent Details</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Relationship</th>
                                            <th>Date of Birth</th>
                                            <th>Gender</th>
                                            <th>Phone</th>
                                            <th>Email</th>
                                            <th>Address</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas2.length > 0 ? (
                                            datas2.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.depend_name}</td>
                                                    <td>
                                                        {relationName(
                                                            item.depend_relation
                                                        )}
                                                    </td>
                                                    <td>
                                                        {item.depend_bitrh_day}
                                                    </td>
                                                    <td>
                                                        {genderName(
                                                            item.depend_gender
                                                        )}
                                                    </td>
                                                    <td>{item.depend_phone}</td>
                                                    <td>{item.depend_email}</td>
                                                    <td>
                                                        {item.depend_address}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                                <p className="h4"> Emergency Details</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Relationship</th>
                                            <th>Date of Birth</th>
                                            <th>Gender</th>
                                            <th>Phone</th>
                                            <th>Email</th>
                                            <th>Address</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas3.length > 0 ? (
                                            datas3.map((item, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        {item.emergency_name}
                                                    </td>
                                                    <td>
                                                        {relationName(
                                                            item.emergency_relation
                                                        )}
                                                    </td>
                                                    <td>
                                                        {
                                                            item.emergency_bitrh_day
                                                        }
                                                    </td>
                                                    <td>
                                                        {genderName(
                                                            item.emergency_gender
                                                        )}
                                                    </td>
                                                    <td>
                                                        {item.emergency_phone}
                                                    </td>
                                                    <td>
                                                        {item.emergency_email}
                                                    </td>
                                                    <td>
                                                        {item.emergency_address}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                                <p className="h4"> Nominee Details</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Statury Item</th>
                                            <th>Nominee Name</th>
                                            <th>Relationship</th>
                                            <th>Date of Birth</th>
                                            <th>Percentage</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas4.length > 0 ? (
                                            datas4.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.statury_item}</td>
                                                    <td>{item.nominee_name}</td>
                                                    <td>
                                                        {relationName(
                                                            item.nominee_relation
                                                        )}
                                                    </td>
                                                    <td>
                                                        {item.nominee_birth}
                                                    </td>
                                                    <td>
                                                        {item.nominee_percent}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Education Info */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">
                                    Education Qualification
                                </p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Qualification</th>
                                            <th>Passing Year</th>
                                            <th>Major</th>
                                            <th>Board</th>
                                            <th>Institute</th>
                                            <th>Result</th>
                                            <th>Duration</th>
                                            <th>Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas5.length > 0 ? (
                                            datas5.map((item, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        {item.qualification}
                                                    </td>
                                                    <td>{item.passing_year}</td>
                                                    <td>{item.major}</td>
                                                    <td>
                                                        {educationName(
                                                            item.board
                                                        )}
                                                    </td>
                                                    <td>{item.institute}</td>
                                                    <td>{item.result}</td>
                                                    <td>{item.duration}</td>
                                                    <td>{item.edu_remarks}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="8">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Training */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">Training Attended</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Course Title</th>
                                            <th>Course Description</th>
                                            <th>Course Start Date</th>
                                            <th>Course End Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas6.length > 0 ? (
                                            datas6.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.course_title}</td>
                                                    <td>
                                                        {
                                                            item.course_description
                                                        }
                                                    </td>
                                                    <td>
                                                        {item.course_start_date}
                                                    </td>
                                                    <td>
                                                        {item.course_end_date}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Bank */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">Bank Details</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Bank Name</th>
                                            <th>Branch Name</th>
                                            <th>Account Number</th>
                                            <th>Account Type</th>
                                            <th>Currency</th>
                                            <th>Start Date</th>
                                            <th>End Date</th>
                                            <th>Active</th>
                                            <th>Order</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas7.length > 0 ? (
                                            datas7.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.bank_name}</td>
                                                    <td>{item.branch_name}</td>
                                                    <td>
                                                        {item.account_number}
                                                    </td>
                                                    <td>{item.account_type}</td>
                                                    <td>
                                                        {currency(
                                                            item.currency
                                                        )}
                                                    </td>
                                                    <td>
                                                        {item.account_start}
                                                    </td>
                                                    <td>{item.account_end}</td>
                                                    <td>{item.active}</td>
                                                    <td>{item.bank_order}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="9">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Passport */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">Passport Details</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Article Category</th>
                                            <th>Date of Issue</th>
                                            <th>Date of Expire</th>
                                            <th>Document No</th>
                                            <th>Country of Origin</th>
                                            <th>Place of Issue</th>
                                            <th>Comments</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas8.length > 0 ? (
                                            datas8.map((item, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        {attachmentName(
                                                            item.article_category
                                                        )}
                                                    </td>
                                                    <td>
                                                        {item.passport_issue}
                                                    </td>
                                                    <td>
                                                        {item.passport_expire}
                                                    </td>
                                                    <td>{item.passport_dno}</td>
                                                    <td>
                                                        {origin(
                                                            item.country_of_origin
                                                        )}
                                                    </td>
                                                    <td>
                                                        {item.place_of_issue}
                                                    </td>
                                                    <td>{item.comments}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Attachment */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">Attachment Details</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Attachment Type</th>
                                            <th>Visible To</th>
                                            <th>Document No</th>
                                            <th>Submitted date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas9.length > 0 ? (
                                            datas9.map((item, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        {item.attachment_name}
                                                    </td>
                                                    <td>
                                                        {attachmentName(
                                                            item.attachment_type
                                                        )}
                                                    </td>
                                                    <td>{item.visible_to}</td>
                                                    <td>{item.document_no}</td>
                                                    <td>{item.submit_date}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Office Item */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">Office Item</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Item Name</th>
                                            <th>Date of Issue</th>
                                            <th>Returnable Date</th>
                                            <th>Quantity</th>
                                            <th>Model</th>
                                            <th>Condition</th>
                                            <th>Serial Number</th>
                                            <th>Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {datas10.length > 0 ? (
                                            datas10.map((item, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        {item.office_item_name}
                                                    </td>
                                                    <td>
                                                        {item.office_date_issue}
                                                    </td>
                                                    <td>
                                                        {
                                                            item.office_returnable_date
                                                        }
                                                    </td>
                                                    <td>{item.quantity}</td>
                                                    <td>{item.model}</td>
                                                    <td>{item.condition}</td>
                                                    <td>
                                                        {item.serial_number}
                                                    </td>
                                                    <td>{item.remarks}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="8">
                                                    No data available
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {/* Reporting Hierarchy */}
                            <div className="table-responsive">
                                <p className="h3 p-2 text-center">Reporting Hierarchy</p>
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="showEmployee"
                                >
                                    <thead>
                                        <tr>
                                            <th>Direct Subordinates</th>
                                            <th>Indirect Subordinates</th>
                                            <th>Direct/Indirect Supervisors</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                {getUserNames(
                                                    employee.direct_reporting
                                                )}
                                            </td>
                                            <td>
                                                {getUserNames(
                                                    employee.indirect_reporting
                                                )}
                                            </td>
                                            <td>
                                                {getUserNames(
                                                    employee.supervisor_reporting
                                                )}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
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
                                    <li className="nav-item">
                                        <a
                                            href="#tab1"
                                            data-bs-toggle="tab"
                                            aria-expanded="false"
                                            className="nav-link active"
                                        >
                                            General Information
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a
                                            href="#tab2"
                                            data-bs-toggle="tab"
                                            aria-expanded="false"
                                            className="nav-link"
                                        >
                                            Personal Address
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a
                                            href="#tab3"
                                            data-bs-toggle="tab"
                                            aria-expanded="false"
                                            className="nav-link"
                                        >
                                            Official Contact
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a
                                            href="#tab4"
                                            data-bs-toggle="tab"
                                            aria-expanded="false"
                                            className="nav-link"
                                        >
                                            Documents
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
                                        <ContactDetails></ContactDetails>
                                    </div>
                                    <div className="tab-pane" id="tab3">
                                        <ContactDetails></ContactDetails>
                                    </div>
                                    <div className="tab-pane" id="tab4">
                                        <Attachment
                                            attachments={attachments}
                                        ></Attachment>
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
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#self1"
                                        aria-expanded="false"
                                        aria-controls="self1"
                                    >
                                        Work Experience Details
                                    </button>
                                </h2>
                                <div
                                    id="self1"
                                    className="accordion-collapse"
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
                                        data-bs-target="#self2"
                                        aria-expanded="false"
                                        aria-controls="self2"
                                    >
                                        Family Information
                                    </button>
                                </h2>
                                <div
                                    id="self2"
                                    className="accordion-collapse"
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
                                        data-bs-target="#self3"
                                        aria-expanded="false"
                                        aria-controls="self3"
                                    >
                                        Educational Qualification
                                    </button>
                                </h2>
                                <div
                                    id="self3"
                                    className="accordion-collapse"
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
                                        data-bs-target="#self4"
                                        aria-expanded="false"
                                        aria-controls="self4"
                                    >
                                        Training Attended
                                    </button>
                                </h2>
                                <div
                                    id="self4"
                                    className="accordion-collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <Training></Training>
                                    </div>
                                </div>
                            </div>
                            {/* Bank Details */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#self5"
                                        aria-expanded="false"
                                        aria-controls="self5"
                                    >
                                        Bank Details
                                    </button>
                                </h2>
                                <div
                                    id="self5"
                                    className="accordion-collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        {/* <BankDetails></BankDetails> */}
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
                                        data-bs-target="#self6"
                                        aria-expanded="false"
                                        aria-controls="self6"
                                    >
                                        Passport and Other Articles
                                    </button>
                                </h2>
                                <div
                                    id="self6"
                                    className="accordion-collapse"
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
                                        data-bs-target="#self7"
                                        aria-expanded="false"
                                        aria-controls="self7"
                                    >
                                        Attachments
                                    </button>
                                </h2>
                                <div
                                    id="self7"
                                    className="accordion-collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <Attachment
                                            attachments={attachments}
                                        ></Attachment>
                                    </div>
                                </div>
                            </div>
                            {/* Office Item */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#self8"
                                        aria-expanded="false"
                                        aria-controls="self8"
                                    >
                                        Office Items Issued
                                    </button>
                                </h2>
                                <div
                                    id="self8"
                                    className="accordion-collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        <OfficeItem></OfficeItem>
                                    </div>
                                </div>
                            </div>
                            {/* Reporting Hierarchy */}
                            <div className="accordion-item mt-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#self9"
                                        aria-expanded="false"
                                        aria-controls="self9"
                                    >
                                        Reporting Hierarchy
                                    </button>
                                </h2>
                                <div
                                    id="self9"
                                    className="accordion-collapse"
                                    data-bs-parent="#accordionExample"
                                >
                                    <div className="accordion-body">
                                        {/* <Reporting employees={employees}></Reporting> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
