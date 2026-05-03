import React from "react";
import Tree from "react-d3-tree";

const orgChart = {
    name: "CEO",
    children: [
        {
            name: "Manager",
            attributes: { department: "Production" },
            children: [
                {
                    name: "Foreman",
                    attributes: { department: "Fabrication" },
                    children: [{ name: "Worker" }],
                },
                {
                    name: "Foreman",
                    attributes: { department: "Assembly" },
                    children: [{ name: "Worker" }],
                },
            ],
        },
    ],
};

const customNode = ({ nodeDatum }) => (
    <foreignObject width={250} height={200} x={-125} y={-100}>
      <div
        className="card rounded-3"
        style={{
          width: "22rem",
          padding: "10px",
          border: "1px solid #ddd",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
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
              <h5 className="card-title mb-0">{nodeDatum.name}</h5>
              <p className="card-text">{nodeDatum.attributes.type}</p>
            </div>
          </div>
          <div id="orgcard-br" />
          <div className="d-flex justify-content-between">
            <div className="text-start">
              <h6 className="mb-0">29</h6>
              <small>Total Employees</small>
            </div>
            <div className="text-start">
              <h6 className="mb-0">9</h6>
              <small>Total Male</small>
            </div>
            <div className="text-start">
              <h6 className="mb-0">3</h6>
              <small>Total Female</small>
            </div>
          </div>
        </div>
        <div id="expand">
          <i className="fa-solid fa-plus"></i>
          <i className="fa-solid fa-minus"></i>
        </div>
        <div id="orgcard">
          <div id="orgcard-count">
            <span>3</span>
          </div>
        </div>
      </div>
    </foreignObject>
  );
export default function OrgChartTree() {
    return (
        <div id="treeWrapper" style={{ width: "100em", height: "50em" }}>
            {/* <Tree data={orgChart} renderCustomNodeElement={renderCustomNode} /> */}
            <Tree
                data={orgChart}
                orientation="vertical" // Options: 'vertical' or 'horizontal'
                translate={{ x: 550, y: 100 }} // Position the tree
                zoom={0.75} // Initial zoom level
                separation={{ siblings: 1, nonSiblings: 2 }} // Spacing between nodes
                pathFunc="elbow"
            />
            
        </div>
    );
}

