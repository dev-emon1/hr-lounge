import React, { useEffect, useRef, useState } from "react";
// import OrgChart from "@balkangraph/orgchart.js";
import Layout from "@/Layouts/Layout";
import { usePage } from "@inertiajs/react";

const OrgChartComponent = () => {
    const { counts,company_hierarchy, definitions, employees } = usePage().props;
    const chartContainerRef = useRef(null);
    const [modalData, setModalData] = useState(null);

    // groups
    const group = company_hierarchy.find((item) => item.upper_label === null);

    // companies under the group
    const companies = company_hierarchy.filter(
        (item) => item.upper_label === group.id
    );

    // sections
    const allSection = company_hierarchy.filter(
        (item) =>
            companies.some((company) => company.id === item.upper_label) &&
            item.company_definition_id === 3
    );
    // departments
    const departments = company_hierarchy.filter(
        (item) =>
            companies.some((company) => company.id === item.upper_label) &&
            item.company_definition_id === 4
    );
    // Subdepartments
    const subdepartments = company_hierarchy.filter(
        (item) =>
            companies.some((company) => company.id === item.upper_label) &&
            item.company_definition_id === 5
    );
    // Team
    const team = company_hierarchy.filter(
        (item) =>
            companies.some((company) => company.id === item.upper_label) &&
            item.company_definition_id === 6
    );
    //Definition
    const name = (id) => {
        const item = definitions.find((d) => d.id === id);
        return item ? item.label_name : "N/A";
    };

    //Employee
    // const totalEmployees = employees.filter(employee => employee.client_id !== 1).length;
    const totalEmployees = employees.slice(1).length;


    const totalEmployee = employees.map((item) => {
        // Check if workstation_details is not null or undefined
        if (item.workstation_details) {
            try {
                const datas = JSON.parse(item.workstation_details);
                const data = datas.length;
                console.log("");
            } catch (error) {
                // console.error("Error parsing workstation_details:", error);
            }
        } else {
            // console.log("workstation_details is null or undefined for employee:", item);
        }
    });

    useEffect(() => {
        OrgChart.templates.myTemplate = Object.assign(
            {},
            OrgChart.templates.olivia
        );

        OrgChart.templates.myTemplate.size = [300, 120];
        OrgChart.templates.myTemplate.name = `<text style="font-size: 14px; font-weight: bold;" fill="#000000" x="90" y="40" text-anchor="start">{val}</text>`;
        OrgChart.templates.myTemplate.title = `<text style="font-size: 12px;" fill="#000000" x="90" y="60" text-anchor="start">{val}</text>`;
        OrgChart.templates.myTemplate.img = `<clipPath id="ulaImg"><circle cx="100" cy="150" r="40"></circle></clipPath>
        <image preserveAspectRatio="xMidYMid slice" clip-path="url(#ulaImg)" xlink:href="{val}" x="15" y="10" width="80" height="80"></image>`;
        OrgChart.templates.myTemplate.totalEm = `<text style="font-size: 12px;" fill="#000000" x="180" y="90" text-anchor="start">{val}</text>`;
        // OrgChart.templates.myTemplate.totalMale = `<text style="font-size: 12px;" fill="#000000" x="150" y="100" text-anchor="middle">{val}</text>`;
        // OrgChart.templates.myTemplate.totalFemale = `<text style="font-size: 12px;" fill="#000000" x="250" y="100" text-anchor="middle">{val}</text>`;
        OrgChart.templates.myTemplate.tem = `<text style="font-size: 12px;" fill="#000000" x="90" y="90" text-anchor="start">{val}</text>`;
        // OrgChart.templates.myTemplate.tm = `<text style="font-size: 12px;" fill="#000000" x="150" y="120" text-anchor="middle">{val}</text>`;
        // OrgChart.templates.myTemplate.tf = `<text style="font-size: 12px;" fill="#000000" x="250" y="120" text-anchor="middle">{val}</text>`;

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

        const nodes = [
            // Group Node
            {
                id: "1",
                name: group.hierarchy_name,
                title: name(group.company_definition_id),
                img: "https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png",
                totalEm: totalEmployees,
                totalMale: "20",
                totalFemale: "15",
                tem: "Total Employee",
                tm: "Total Male",
                tf: "Total Female",
            },

            // Company Nodes
            ...companies.map((company) => {
                const companyEmployees = employees.filter(e => e.company_id === company.id);
                return {
                    id: company.id,
                    pid: 1, // Parent is the group
                    name: company.hierarchy_name,
                    title: name(company.company_definition_id),
                    img: "https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png",
                    totalEm: counts.companies[company.id] || 0,
                    totalMale: "20",
                    totalFemale: "15",
                    tem: "Total Employee",
                    tm: "Total Male",
                    tf: "Total Female",
                };
            }),

            // Section Nodes (set pid to the related company's id)
            ...allSection.map((section) => ({
                id: section.id,
                pid: section.upper_label,
                name: section.hierarchy_name,
                title: name(section.company_definition_id),
                img: "https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png",
                totalEm: counts.sections[section.id] || 0,
                totalMale: "20",
                totalFemale: "15",
                tem: "Total Employee",
                tm: "Total Male",
                tf: "Total Female",
            })),

            // Department
            ...departments.map((department) => ({
                id: department.id,
                pid: department.parent_label,
                name: department.hierarchy_name,
                title: name(department.company_definition_id),
                img: "https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png",
                totalEm: counts.departments[department.id] || 0,
                totalMale: "20",
                totalFemale: "15",
                tem: "Total Employee",
                tm: "Total Male",
                tf: "Total Female",
            })),

            // Sub Department
            ...subdepartments.map((sub) => ({
                id: sub.id,
                pid: sub.parent_label,
                name: sub.hierarchy_name,
                title: name(sub.company_definition_id),
                img: "https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png",
                totalEm: counts.subdepartments[sub.id] || 0,
                totalMale: "20",
                totalFemale: "15",
                tem: "Total Employee",
                tm: "Total Male",
                tf: "Total Female",
            })),

            // Team
            ...team.map((t) => ({
                id: t.id,
                pid: t.parent_label,
                name: t.hierarchy_name,
                title: name(t.company_definition_id),
                img: "https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png",
                totalEm: counts.teams[t.id] || 0,
                totalMale: "20",
                totalFemale: "15",
                tem: "Total Employee",
                tm: "Total Male",
                tf: "Total Female",
            })),
        ];

        // Load the nodes into the chart
        chart.load(nodes);

        // Add click event to open modal on each node
        chart.on("click", function (sender, args) {
            const nodeId = args.node.id;
            const clickedNode = nodes.find((node) => node.id === nodeId);
            

            // Set dynamic modal data
            setModalData(clickedNode);

            const modal = new window.bootstrap.Modal(
                document.getElementById("exampleModal")
            );
            modal.show();
        });

        // Cleanup the chart on component unmount
        return () => {
            chart.destroy();
        };
    },[counts, company_hierarchy, definitions, employees]);

    return (
        <Layout>
            <div id="tree" ref={chartContainerRef}></div>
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
                                <div className="container" id="comHier">
                                    <input
                                        type="text"
                                        className="form-control mb-1"
                                        placeholder="Search keyword"
                                    />
                                    {modalData ? (
                                    <div className="card mb-1">
                                        <div className="d-flex p-1">
                                            <div>
                                                <img
                                                    className="rounded-circle"
                                                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                                    alt=""
                                                    width={70}
                                                />
                                            </div>
                                            <div className="px-2 text-start lh-1">
                                                <p className="h4">Demo Name</p>
                                                <p>EmployeeID: 425252</p>
                                                <p>Designation: Designer</p>
                                                <p>
                                                    Job Duration: 3 years 6
                                                    months 13 days
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    ):""}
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
