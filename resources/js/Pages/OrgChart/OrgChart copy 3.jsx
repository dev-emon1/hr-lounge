import React, { useEffect, useRef, useState } from "react";
import ApexTree from "apextree";
import Layout from "@/Layouts/Layout";
import OrgModal from "@/Components/OrgModal";
import { usePage } from "@inertiajs/react";

const TreeComponent = () => {
    const {company_hierarchy, definitions, employees} = usePage().props;
    const treeRef = useRef(null);
    const [selectedNode, setSelectedNode] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    console.log("company_hierarchy", company_hierarchy);
    console.log("definitions", definitions);
    console.log("employees", employees);
    

    const definitionName = (id) => {
        const definition = definitions.find((def) => def.id === id);
        return definition ? definition.label_name : "Unknown";
    };
    const buildTree = (hierarchy, parentId = null) => {
        return hierarchy
            .filter((item) => item.upper_label === parentId)
            .map((item) => ({
                id: item.id.toString(),
                data: {
                    // imageURL: "https://i.pravatar.cc/300?img=" + (50 + item.id),
                    imageURL: 'https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png',
                    name: item.hierarchy_name,
                    definitionName: definitionName(item.company_definition_id),
                },
                children: buildTree(hierarchy, item.id),
            }));
    };

    useEffect(() => {
        const group = company_hierarchy.find((item) => item.upper_label === null);
    
        const data = {
            id: group.id.toString(),
            data: {
                // imageURL: "https://i.pravatar.cc/300?img=68",
                imageURL: "https://www.pngfind.com/pngs/m/80-804923_png-file-svg-icon-for-company-profile-transparent.png",
                name: group.hierarchy_name,
                definitionName: definitionName(group.company_definition_id),
            },
            children: buildTree(company_hierarchy, group.id),
        };

        const options = {
            contentKey: "data",
            width: 1400,
            // height: 600,
            nodeWidth: 220,
            nodeHeight: 100,
            fontColor: "#fff",
            borderColor: "#333",
            childrenSpacing: 50,
            siblingSpacing: 20,
            direction: "top",
            enableExpandCollapse: true,
            nodeTemplate: (content) => `
                <div style='color:#3c3c3c; padding:5px'>
                <div style='display: flex; gap: 10px; height: 100%; margin-top: 0.5rem;'>
                    <div>
                        <img style='width: 40px; height: 40px; border-radius: 50%; margin-top: 0px' src='${content.imageURL}' alt='' />
                    </div>
                        <div style="text-align: start;">
                            <h5 style='margin-bottom: 0px'>${content.name}</h5>
                            <p>${content.definitionName}</p>
                        </div>
                </div>
                <div style='display: flex; justify-content:space-between; margin-top: 10px;'>
                    <div style='text-align: center;'>
                                    <h6 style='margin-bottom: 0px;'>29</h6>
                                    <small>Total Employees</small>
                                </div>
                                <div style='text-align: start;'>
                                    <h6 style='margin-bottom: 0px;'>9</h6>
                                    <small>Total Male</small>
                                </div>
                                <div style='text-align: start;'>
                                    <h6 style='margin-bottom: 0px;'>3</h6>
                                    <small>Total Female</small>
                                </div>
                </div>
                </div>
            `,
            canvasStyle: "border: 1px solid black; background: #f6f6f6;",
            enableToolbar: true,
        };

        if (treeRef.current) {
            const tree = new ApexTree(treeRef.current, options);
            tree.render(data);

            // Add node click event
            const nodes = treeRef.current.querySelectorAll('.apextree-node');
            nodes.forEach(node => {
                node.addEventListener('click', () => {
                    const nodeId = node.getAttribute('data-node-id');
                    const nodeData = findNodeDataById(nodeId, data); // You might need to implement this function
                    setSelectedNode(nodeData);
                    setIsModalOpen(true);
                });
            });
        }
    }, []);
    const findNodeDataById = (nodeId, data) => {
        // Recursively search through the tree data for the node with the matching ID
        if (data.id === nodeId) {
            return data;
        }
    
        if (data.children) {
            for (let child of data.children) {
                const result = findNodeDataById(nodeId, child);
                if (result) {
                    return result;
                }
            }
        }
    
        return null; // Return null if the node is not found
    };
    
    return (
        <Layout>
            <div id="svg-tree" ref={treeRef}></div>
            {isModalOpen && (
                <OrgModal selectedNode={selectedNode} onClose={() => setIsModalOpen(false)} />
            )}
        </Layout>
    );
};

export default TreeComponent;
