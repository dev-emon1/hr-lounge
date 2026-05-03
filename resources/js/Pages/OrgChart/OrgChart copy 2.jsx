import React, { useEffect, useRef, useState } from "react";
import ApexTree from "apextree";
import Layout from "@/Layouts/Layout";
import OrgModal from "@/Components/OrgModal";
import { usePage } from "@inertiajs/react";

const TreeComponent = () => {
    const { counts,company_hierarchy, definitions, employees } = usePage().props;
    const treeRef = useRef(null);
    const [selectedNode, setSelectedNode] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // groups
    const group = company_hierarchy.find((item) => item.upper_label === null);

    // companies under the group
    const companies = company_hierarchy.filter(
        (item) => item.upper_label === group.id
    );
console.log(company_hierarchy);

    useEffect(() => {
        const data = {
            id: "ms",
            data: {
                imageURL: "https://i.pravatar.cc/300?img=68",
                name: "Margret Swanson",
            },
            children: [
                {
                    id: "mh",
                    data: {
                        imageURL: "https://i.pravatar.cc/300?img=69",
                        name: "Mark Hudson",
                    },
                    children: [
                        {
                            id: "kb",
                            data: {
                                imageURL: "https://i.pravatar.cc/300?img=65",
                                name: "Karyn Borbas",
                            },
                        },
                        {
                            id: "cr",
                            data: {
                                imageURL: "https://i.pravatar.cc/300?img=60",
                                name: "Chris Rup",
                            },
                        },
                    ],
                },
                {
                    id: "cs",
                    data: {
                        imageURL: "https://i.pravatar.cc/300?img=59",
                        name: "Chris Lysek",
                    },
                    children: [
                        {
                            id: "Noah_Chandler",
                            data: {
                                imageURL: "https://i.pravatar.cc/300?img=57",
                                name: "Noah Chandler",
                            },
                        },
                        {
                            id: "Felix_Wagner",
                            data: {
                                imageURL: "https://i.pravatar.cc/300?img=52",
                                name: "Felix Wagner",
                            },
                            // options: {
                            //     // nodeBGColor: "#0081a7",
                            //     nodeBGColorHover: "#0081a7",
                            // },
                        },
                    ],
                },
            ],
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
                    <h5 style='margin-bottom: 0px'>${group.hierarchy_name}</h5>
                    <p>Group</p>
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
