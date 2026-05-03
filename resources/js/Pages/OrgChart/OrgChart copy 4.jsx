import React, { useState } from "react";
import Layout from "@/Layouts/Layout"; // Assuming Layout is a valid component
// import { usePage } from "@inertiajs/react"; // Not used in this specific example, but kept for context

// Basic data structure for the org chart
const orgData = [
    {
        id: "abc",
        name: "Abc",
        type: "Group / Holding Company",
        employees: 4,
        parentId: null, // Top-level node
    },
    {
        id: "a",
        name: "A",
        type: "Company / Legal Entity",
        employees: 0,
        parentId: "abc",
    },
    {
        id: "b",
        name: "B",
        type: "Company / Legal Entity",
        employees: 0,
        parentId: "abc",
    },
    {
        id: "a1",
        name: "A1",
        type: "Subsidiary",
        employees: 2,
        parentId: "a",
    },
    {
        id: "a2",
        name: "A2",
        type: "Subsidiary",
        employees: 1,
        parentId: "a",
    },
    {
        id: "b1",
        name: "B1",
        type: "Branch",
        employees: 3,
        parentId: "b",
    },
];

// Helper function to build a tree structure from flat data
const buildTree = (data, parentId = null) => {
    const nodes = data.filter((node) => node.parentId === parentId);
    return nodes.map((node) => ({
        ...node,
        children: buildTree(data, node.id),
    }));
};

// Recursive component to render each node and its children
const OrgChartNode = ({ node, allNodes, expandedNodes, toggleExpand }) => {
    const isExpanded = expandedNodes[node.id];
    const children = allNodes.filter((n) => n.parentId === node.id);
    const hasChildren = children.length > 0;

    return (
        <div className="orgchart-node-wrapper">
            <div className="card text-center shadow-sm orgchart-card">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        {/* Placeholder for the building icon */}
                        <div className="">
                            <img
                                src="https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png"
                                alt=""
                                style={{ width: "24px", height: "24px" }}
                            />
                        </div>
                        <div className="flex-grow-1 text-center"> {/* Center text within the remaining space */}
                            <h5 className="card-title mb-0">{node.name}</h5>
                            <p className="card-text text-muted mb-1">
                                {node.type}
                            </p>
                            <p className="card-text">
                                Total Employee: {node.employees}
                            </p>
                        </div>
                    </div>
                    {hasChildren && (
                        <button
                            className="btn btn-outline-secondary btn-sm rounded-circle position-absolute bottom-3 start-50 translate-middle-x bg-white orgchart-toggle-btn"
                            onClick={() => toggleExpand(node.id)}
                        >
                            {isExpanded ? "-" : "+"}
                        </button>
                    )}
                </div>
            </div>

            {isExpanded && hasChildren && (
                <div className="orgchart-children-container">
                    {children.map((childNode) => (
                        <OrgChartNode
                            key={childNode.id}
                            node={childNode}
                            allNodes={allNodes}
                            expandedNodes={expandedNodes}
                            toggleExpand={toggleExpand}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const OrgChartComponent = () => {
    // State to keep track of expanded/collapsed nodes
    const [expandedNodes, setExpandedNodes] = useState({ abc: true }); // 'abc' is expanded by default

    // Function to toggle expand/collapse state for a node
    const toggleExpand = (nodeId) => {
        setExpandedNodes((prev) => ({
            ...prev,
            [nodeId]: !prev[nodeId],
        }));
    };

    // Find the root node(s)
    const rootNodes = orgData.filter((node) => node.parentId === null);

    return (
        <Layout>
            <div className="container mt-5 orgchart-container"> 
                {rootNodes.map((rootNode) => (
                    <OrgChartNode
                        key={rootNode.id}
                        node={rootNode}
                        allNodes={orgData} // Pass all data to filter children at each level
                        expandedNodes={expandedNodes}
                        toggleExpand={toggleExpand}
                    />
                ))}
            </div>
        </Layout>
    );
};

export default OrgChartComponent;