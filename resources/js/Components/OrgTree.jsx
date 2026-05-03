import React, { useState } from "react";

const TreeNode = ({ node }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpand = () => {
        setIsExpanded((prev) => !prev);
    };

    return (
        <div style={{ marginLeft: node.level * -200, position: "relative" }}>
            {/* Line Connector */}
            {node.level > 0 && (
                <>
                    <div
                        className="vertical-line"
                        style={{
                            position: "absolute",
                            top: -20,
                            left: "50%",
                            height: 20,
                            width: 2,
                            backgroundColor: "#ccc",
                        }}
                    ></div>
                    <div
                        className="horizontal-line"
                        style={{
                            position: "absolute",
                            top: -20,
                            left: 0,
                            width: "100%",
                            height: 2,
                            backgroundColor: "#ccc",
                        }}
                    ></div>
                </>
            )}

            {/* Card for Each Node */}
            <div
                className="card rounded-3"
                style={{ width: "22rem", height: "120px", marginBottom: "30px" }}
                id="orgchart"
            >
                <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                        <div className="me-2">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-ZjviUDptiVQI7qIDOrDIoFvV0Z0wW9gs7g&s"
                                className="rounded-circle shadow border border-light p-1"
                                alt="Logo"
                                style={{ width: 40, height: 40 }}
                            />
                        </div>
                        <div className="text-start">
                            <h5 className="card-title mb-0">{node.name}</h5>
                            <p className="card-text">{node.type}</p>
                        </div>
                    </div>
                    <div className="d-flex justify-content-between">
                        <div className="text-start">
                            <h6 className="mb-0">{node.employees}</h6>
                            <small>Total Employees</small>
                        </div>
                        <div className="text-start">
                            <h6 className="mb-0">{node.males}</h6>
                            <small>Total Male</small>
                        </div>
                        <div className="text-start">
                            <h6 className="mb-0">{node.females}</h6>
                            <small>Total Female</small>
                        </div>
                    </div>
                </div>
                {/* Expand/Collapse Button */}
                {node.children && (
                    <div onClick={toggleExpand} className="plus-minus">
                        {isExpanded ? (
                            <i className="fa-solid fa-minus"></i>
                        ) : (
                            <i className="fa-solid fa-plus"></i>
                        )}
                    </div>
                )}
            </div>

            {/* Render Children if Expanded */}
            {isExpanded &&
                node.children &&
                node.children.map((child, index) => (
                    <TreeNode key={index} node={child} />
                ))}
        </div>
    );
};

const TreeStructure = () => {
    // Example Tree Data
    const data = {
        name: "A&A Group",
        type: "Group",
        employees: 29,
        males: 15,
        females: 14,
        level: 0,
        children: [
            {
                name: "A&A Logistics",
                type: "Company",
                employees: 12,
                males: 7,
                females: 5,
                level: 1,
                children: [
                    { name: "Finance", type: "Department", employees: 5, males: 3, females: 2, level: 2 },
                    { name: "IT", type: "Department", employees: 4, males: 3, females: 1, level: 2 },
                ],
            },
            {
                name: "A&A International",
                type: "Company",
                employees: 17,
                males: 8,
                females: 9,
                level: 1,
                children: [
                    { name: "HR & Admin", type: "Department", employees: 10, males: 5, females: 5, level: 2 },
                ],
            },
        ],
    };

    return (
        <div style={{ padding: 20 }}>
            <TreeNode node={data} />
        </div>
    );
};

export default TreeStructure;
