import React, { useEffect, useRef, useState } from "react";
// import OrgChart from "@balkangraph/orgchart.js";
import Layout from "@/Layouts/Layout";
import { usePage } from "@inertiajs/react";

const OrgChartComponent = () => {
    const { employees, reportings, designations } = usePage().props;
    const chartContainerRef = useRef(null);
    const [modalData, setModalData] = useState(null);

    useEffect(() => {
        OrgChart.templates.myTemplate = Object.assign(
            {},
            OrgChart.templates.olivia
        ); 

        OrgChart.templates.myTemplate.size = [300, 150];
        OrgChart.templates.myTemplate.name = `<text style="font-size: 14px; font-weight: bold;" fill="#000000" x="90" y="40" text-anchor="start">{val}</text>`;
        OrgChart.templates.myTemplate.title = `<text style="font-size: 12px;" fill="#000000" x="90" y="60" text-anchor="start">{val}</text>`;
        OrgChart.templates.myTemplate.img = `<clipPath id="ulaImg"><circle cx="100" cy="150" r="40"></circle></clipPath>
        <image preserveAspectRatio="xMidYMid slice" clip-path="url(#ulaImg)" xlink:href="{val}" x="15" y="10" width="80" height="80"></image>`;
        OrgChart.templates.myTemplate.totalEm = `<text style="font-size: 12px;" fill="#000000" x="50" y="100" text-anchor="middle">{val}</text>`;
        OrgChart.templates.myTemplate.totalMale = `<text style="font-size: 12px;" fill="#000000" x="150" y="100" text-anchor="middle">{val}</text>`;
        OrgChart.templates.myTemplate.totalFemale = `<text style="font-size: 12px;" fill="#000000" x="250" y="100" text-anchor="middle">{val}</text>`;
        OrgChart.templates.myTemplate.tem = `<text style="font-size: 12px;" fill="#000000" x="50" y="120" text-anchor="middle">{val}</text>`;
        OrgChart.templates.myTemplate.tm = `<text style="font-size: 12px;" fill="#000000" x="150" y="120" text-anchor="middle">{val}</text>`;
        OrgChart.templates.myTemplate.tf = `<text style="font-size: 12px;" fill="#000000" x="250" y="120" text-anchor="middle">{val}</text>`;

        // Initialize the OrgChart
        let chart = new OrgChart(chartContainerRef.current, {
            template: "myTemplate",
            mode: "light",
            layout: OrgChart.mixed,
            mouseScrool: OrgChart.action.ctrlZoom,
            align: OrgChart.ORIENTATION,
            menu: {
                pdfPreview: {
                    text: "PDF Preview",
                    icon: OrgChart.icon.pdf(24, 24, "#7A7A7A"),
                    onClick: preview,
                },
                pdf: { text: "Export PDF" },
            },
            nodeBinding: {
                name: "name",
                title: "title",
                img: "img",
                totalEm: "totalEm",
                totalMale: "totalMale",
                totalFemale: "totalFemale",
                tem: "tem",
                tm: "tm",
                tf: "tf",
                tem: "tem",
                tm: "tm",
                tf: "tf",
            },
            collapse: { level: 1 },
        });

        // PDF Preview function
        function preview() {
            OrgChart.pdfPrevUI.show(chart, { format: "A4" });
        }
        const nodes = reportings.map((rep) => {
            // Total employee from Reportings
            const directSub = rep.direct_subordinates_id
                ? rep.direct_subordinates_id.split(",")
                : [];
            const inDirectSub = rep.indirect_subordinates_id
                ? rep.indirect_subordinates_id.split(",")
                : [];

            const totaldirectSub = directSub.length;
            const totalIndirectSub = inDirectSub.length;

            // employee table - male , female, name, image
            const total = directSub.concat(inDirectSub);

            const genders = total.map((item) => {
                const matchedEmployee = employees.find(
                    (em) => String(em.employee_id) === String(item)
                );
                return matchedEmployee;
            });

            // Get gender labels for direct subordinates
            const glabels = genders.map((item) => {
                if (item) {
                    switch (item.gender_id) {
                        case 1:
                            return "Male";
                        case 2:
                            return "Female";
                        default:
                            return "Other";
                    }
                }
                return "Unknown"; // In case the employee is not found
            });

            // count
            const genderCounts = glabels.reduce(
                (counts, gender) => {
                    if (gender === "Male") counts.male++;
                    else if (gender === "Female") counts.female++;
                    else counts.other++;
                    return counts;
                },
                { male: 0, female: 0, other: 0 }
            );

            const maleTotal = genderCounts.male;
            const feMaleTotal = genderCounts.female;

            // name
            const Id = rep.employee_id;
            const data = employees.find((item) => item.employee_id === Id);
            const name = data ? `${data.first_name} ${data.last_name}` : "N/A";

            // image
            const image = data.image
                ? `/images/employee/profile/${data.image}`
                : "/images/employee/profile/default.jpg";
            // Designation
            const safeDesignations = Array.isArray(designations)
                ? designations
                : [];

            const degID =
                data && data.employee_details
                    ? data.employee_details.designation_id
                    : null;
            const designation = degID
                ? safeDesignations.find((item) => item.id === parseInt(degID))
                      ?.name || "N/A"
                : "N/A";
            // console.log(designation);

            return {
                id: rep.employee_id,
                pid: rep.supervisor_id || null,
                img: image,
                name: name,
                title: designation,
                totalEm: totaldirectSub + totalIndirectSub,
                totalMale: maleTotal,
                totalFemale: feMaleTotal,
                tem: "Total Employee",
                tm: "Total Male",
                tf: "Total Female",
            };
        });

        // Load the nodes into the chart
        chart.load(nodes);

        // Add click event to open modal with calculated data
        chart.on("click", function (sender, args) {
            const clickedNodeId = args.node.id;
            const clickedRep = reportings.find(
                (rep) => rep.employee_id === clickedNodeId
            );

            if (clickedRep) {
                const directSub = clickedRep.direct_subordinates_id
                    ? clickedRep.direct_subordinates_id.split(",")
                    : [];
                const inDirectSub = clickedRep.indirect_subordinates_id
                    ? clickedRep.indirect_subordinates_id.split(",")
                    : [];

                const totalEmployees = directSub.concat(inDirectSub).join(",");

                const getEmployees = totalEmployees.split(",").map((data) => {
                    const employee = employees.find((item) => item.employee_id == parseInt(data));
                    return employee;
                });
                const maleId = getEmployees.filter((employee) => employee && employee.gender_id === 1);
                const femaleId = getEmployees.filter((employee) => employee && employee.gender_id === 2);
                const maleEmployees = maleId.map((employee) => employee.employee_id);
                const femaleEmployees = femaleId.map((employee) => employee.employee_id);

                // console.log(maleEmployees);


                // Set the data to show in the modal
                setModalData({
                    directSubordinates: directSub,
                    inDirectSubordinates: inDirectSub,
                    totalEmployee: directSub.concat(inDirectSub).join(","),
                    maleEmployees: maleEmployees,
                    femaleEmployees: femaleEmployees
                });

                // Show the modal
                const modal = new window.bootstrap.Modal(
                    document.getElementById("exampleModal")
                );
                modal.show();
            }
        });

        // Cleanup the chart on component unmount
        return () => {
            chart.destroy();
        };
    }, [reportings, employees]);

    return (
        <Layout>
            <div id="tree" ref={chartContainerRef}></div>
            {/* Modal */}
            <div id="empmodal">
                <div
                    className="modal fade mt-5"
                    id="exampleModal"
                    tabIndex={-1}
                    role="dialog"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5
                                    className="modal-title"
                                    id="exampleModalLabel"
                                >
                                    Employees Summary
                                </h5>
                            </div>
                            <div className="modal-body">
                                <div className="container">
                                    {/* Tab navigation */}
                                    <ul
                                        className="nav nav-tabs"
                                        id="employeeTabs"
                                        role="tablist"
                                    >
                                        <li
                                            className="nav-item"
                                            role="presentation"
                                        >
                                            <a
                                                className="nav-link active"
                                                id="total-employees-tab"
                                                data-bs-toggle="tab"
                                                href="#total-employees"
                                                role="tab"
                                            >
                                                Total Employees
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item"
                                            role="presentation"
                                        >
                                            <a
                                                className="nav-link"
                                                id="total-male-tab"
                                                data-bs-toggle="tab"
                                                href="#total-male"
                                                role="tab"
                                            >
                                                Total Male
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item"
                                            role="presentation"
                                        >
                                            <a
                                                className="nav-link"
                                                id="total-female-tab"
                                                data-bs-toggle="tab"
                                                href="#total-female"
                                                role="tab"
                                            >
                                                Total Female
                                            </a>
                                        </li>
                                    </ul>
                                    {/* Tab content */}
                                    <div
                                        className="tab-content mt-3"
                                        id="employeeTabsContent"
                                    >
                                        {/* Total Employees Tab */}
                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            placeholder="Search keyword"
                                        />
                                        <div
                                            className="tab-pane fade show active"
                                            id="total-employees"
                                            role="tabpanel"
                                        >
                                        
                                            {modalData &&
                                                modalData.totalEmployee &&
                                                modalData.totalEmployee
                                                    .split(",")
                                                    .map((data, index) => {
                                                        const datas =
                                                            employees.find(
                                                                (item) =>
                                                                    item.employee_id ===
                                                                    parseInt(
                                                                        data
                                                                    )
                                                            );
                                                        const name = datas
                                                            ? `${datas.first_name} ${datas.last_name}`
                                                            : "Unknown";
                                                        const image =
                                                            datas.image
                                                                ? `/images/employee/profile/${datas.image}`
                                                                : "/images/employee/profile/default.jpg";
                                                        const safeDesignations =
                                                            Array.isArray(
                                                                designations
                                                            )
                                                                ? designations
                                                                : [];
                                                        const degID =
                                                            datas &&
                                                            datas.employee_details
                                                                ? datas
                                                                      .employee_details
                                                                      .designation_id
                                                                : null;
                                                        const designation =
                                                            degID
                                                                ? safeDesignations.find(
                                                                      (item) =>
                                                                          item.id ===
                                                                          parseInt(
                                                                              degID
                                                                          )
                                                                  )?.name ||
                                                                  "N/A"
                                                                : "N/A";

                                                        const job = datas? datas.join_date : "N/A";
                                                        const calculateJobDuration = (joinDate) => {
                                                            const currentDate = new Date();
                                                            const joinDateObj = new Date(joinDate);
                                                        
                                                            // Calculate the difference in years, months, and days
                                                            let years = currentDate.getFullYear() - joinDateObj.getFullYear();
                                                            let months = currentDate.getMonth() - joinDateObj.getMonth();
                                                            let days = currentDate.getDate() - joinDateObj.getDate();
                                                        
                                                            // Adjust if the current month is before the join month or the day is less than the join day
                                                            if (months < 0) {
                                                                years--;
                                                                months += 12;
                                                            }
                                                        
                                                            if (days < 0) {
                                                                months--;
                                                                const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 0);
                                                                days += prevMonth.getDate(); // Get the number of days in the previous month
                                                            }
                                                        
                                                            // Return the formatted duration
                                                            return `${years} years ${months} months ${days} days`;
                                                        };
                                                        
                                                        // Example usage
                                                        const jobDuration = job !== "N/A" ? calculateJobDuration(job) : "N/A";
                                                        // console.log(job);
                                                        return (
                                                            <div
                                                                className="card mb-1"
                                                                key={index}
                                                            >
                                                                <div className="d-flex p-1">
                                                                    <div>
                                                                        <img
                                                                            className="rounded-circle"
                                                                            src={
                                                                                image
                                                                            }
                                                                            alt=""
                                                                            width={
                                                                                70
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="px-2 text-start lh-1">
                                                                        <p className="h4">
                                                                            {
                                                                                name
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            EmployeeID:
                                                                            {" "}{
                                                                                data
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            Designation:{" "}
                                                                            {
                                                                                designation
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            Job
                                                                            Duration:
                                                                            {" "}{jobDuration}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                        </div>
                                        {/* Total Male Tab */}
                                        <div
                                            className="tab-pane fade"
                                            id="total-male"
                                            role="tabpanel"
                                        >
                                            {modalData &&
                                                modalData.maleEmployees &&
                                                modalData.maleEmployees
                                                    .map((data, index) => {
                                                        const datas =
                                                            employees.find(
                                                                (item) =>
                                                                    item.employee_id ===
                                                                    parseInt(
                                                                        data
                                                                    )
                                                            );
                                                        const name = datas
                                                            ? `${datas.first_name} ${datas.last_name}`
                                                            : "Unknown";
                                                        const image =
                                                            datas.image
                                                                ? `/images/employee/profile/${datas.image}`
                                                                : "/images/employee/profile/default.jpg";
                                                        const safeDesignations =
                                                            Array.isArray(
                                                                designations
                                                            )
                                                                ? designations
                                                                : [];
                                                        const degID =
                                                            datas &&
                                                            datas.employee_details
                                                                ? datas
                                                                      .employee_details
                                                                      .designation_id
                                                                : null;
                                                        const designation =
                                                            degID
                                                                ? safeDesignations.find(
                                                                      (item) =>
                                                                          item.id ===
                                                                          parseInt(
                                                                              degID
                                                                          )
                                                                  )?.name ||
                                                                  "N/A"
                                                                : "N/A";
                                                                const job = datas? datas.join_date : "N/A";
                                                                const calculateJobDuration = (joinDate) => {
                                                                    const currentDate = new Date();
                                                                    const joinDateObj = new Date(joinDate);
                                                                
                                                                    // Calculate the difference in years, months, and days
                                                                    let years = currentDate.getFullYear() - joinDateObj.getFullYear();
                                                                    let months = currentDate.getMonth() - joinDateObj.getMonth();
                                                                    let days = currentDate.getDate() - joinDateObj.getDate();
                                                                
                                                                    // Adjust if the current month is before the join month or the day is less than the join day
                                                                    if (months < 0) {
                                                                        years--;
                                                                        months += 12;
                                                                    }
                                                                
                                                                    if (days < 0) {
                                                                        months--;
                                                                        const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 0);
                                                                        days += prevMonth.getDate(); // Get the number of days in the previous month
                                                                    }
                                                                
                                                                    // Return the formatted duration
                                                                    return `${years} years ${months} months ${days} days`;
                                                                };
                                                                
                                                                // Example usage
                                                                const jobDuration = job !== "N/A" ? calculateJobDuration(job) : "N/A";

                                                        return (
                                                            <div
                                                                className="card mb-1"
                                                                key={index}
                                                            >
                                                                <div className="d-flex p-1">
                                                                    <div>
                                                                        <img
                                                                            className="rounded-circle"
                                                                            src={
                                                                                image
                                                                            }
                                                                            alt=""
                                                                            width={
                                                                                70
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="px-2 text-start lh-1">
                                                                        <p className="h4">
                                                                            {
                                                                                name
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            EmployeeID:
                                                                            {
                                                                                data
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            Designation:{" "}
                                                                            {
                                                                                designation
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            Job
                                                                            Duration:
                                                                           {" "}{jobDuration}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                        </div>
                                        {/* Total Female Tab */}
                                        <div
                                            className="tab-pane fade"
                                            id="total-female"
                                            role="tabpanel"
                                        >
                                            {modalData &&
                                                modalData.femaleEmployees &&
                                                modalData.femaleEmployees
                                                    .map((data, index) => {
                                                        const datas =
                                                            employees.find(
                                                                (item) =>
                                                                    item.employee_id ===
                                                                    parseInt(
                                                                        data
                                                                    )
                                                            );
                                                        const name = datas
                                                            ? `${datas.first_name} ${datas.last_name}`
                                                            : "Unknown";
                                                        const image =
                                                            datas.image
                                                                ? `/images/employee/profile/${datas.image}`
                                                                : "/images/employee/profile/default.jpg";
                                                        const safeDesignations =
                                                            Array.isArray(
                                                                designations
                                                            )
                                                                ? designations
                                                                : [];
                                                        const degID =
                                                            datas &&
                                                            datas.employee_details
                                                                ? datas
                                                                      .employee_details
                                                                      .designation_id
                                                                : null;
                                                        const designation =
                                                            degID
                                                                ? safeDesignations.find(
                                                                      (item) =>
                                                                          item.id ===
                                                                          parseInt(
                                                                              degID
                                                                          )
                                                                  )?.name ||
                                                                  "N/A"
                                                                : "N/A";

                                                                const job = datas? datas.join_date : "N/A";
                                                                const calculateJobDuration = (joinDate) => {
                                                                    const currentDate = new Date();
                                                                    const joinDateObj = new Date(joinDate);
                                                                
                                                                    // Calculate the difference in years, months, and days
                                                                    let years = currentDate.getFullYear() - joinDateObj.getFullYear();
                                                                    let months = currentDate.getMonth() - joinDateObj.getMonth();
                                                                    let days = currentDate.getDate() - joinDateObj.getDate();
                                                                
                                                                    // Adjust if the current month is before the join month or the day is less than the join day
                                                                    if (months < 0) {
                                                                        years--;
                                                                        months += 12;
                                                                    }
                                                                
                                                                    if (days < 0) {
                                                                        months--;
                                                                        const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 0);
                                                                        days += prevMonth.getDate(); // Get the number of days in the previous month
                                                                    }
                                                                
                                                                    // Return the formatted duration
                                                                    return `${years} years ${months} months ${days} days`;
                                                                };
                                                                
                                                                // Example usage
                                                                const jobDuration = job !== "N/A" ? calculateJobDuration(job) : "N/A";
                                                        return (
                                                            <div
                                                                className="card mb-1"
                                                                key={index}
                                                            >
                                                                <div className="d-flex p-1">
                                                                    <div>
                                                                        <img
                                                                            className="rounded-circle"
                                                                            src={
                                                                                image
                                                                            }
                                                                            alt=""
                                                                            width={
                                                                                70
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <div className="px-2 text-start lh-1">
                                                                        <p className="h4">
                                                                            {
                                                                                name
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            EmployeeID:
                                                                            {
                                                                                data
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            Designation:{" "}
                                                                            {
                                                                                designation
                                                                            }
                                                                        </p>
                                                                        <p>
                                                                            Job
                                                                            Duration:
                                                                         {" "}{jobDuration}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default OrgChartComponent;
