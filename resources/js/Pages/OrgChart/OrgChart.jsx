import React, { useState } from "react";
import { OrganizationChart } from "primereact/organizationchart";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "../../../css/tailwind.css";
export default function ColoredDemo() {
    const [data] = useState([
        {
            expanded: true,
            type: "person",
            data: {
                image: "https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png",
                name: "Amy Elsner",
                title: "CEO",
            },
            children: [
                {
                    expanded: true,
                    type: "person",
                    data: {
                        image: "https://primefaces.org/cdn/primereact/images/avatar/annafali.png",
                        name: "Anna Fali",
                        title: "CMO",
                    },
                    children: [{ label: "Sales" }, { label: "Marketing" }],
                },
                {
                    expanded: true,
                    type: "person",
                    data: {
                        image: "https://primefaces.org/cdn/primereact/images/avatar/stephenshaw.png",
                        name: "Stephen Shaw",
                        title: "CTO",
                    },
                    children: [
                        { label: "Development" },
                        { label: "UI/UX Design" },
                    ],
                },
            ],
        },
    ]);

    const nodeTemplate = (node) => {
        if (node.type === "person") {
            return (
                <div className="flex items-center gap-4">
                    <img
                        alt={node.data.name}
                        src={node.data.image}
                        className="w-12 h-12 rounded-full border-2 border-white"
                    />
                    <div>
                        <p className="font-bold text-base">{node.data.name}</p>
                        <p className="text-sm opacity-80">{node.data.title}</p>
                    </div>
                </div>
            );
        }

        return node.label;
    };

    return (
        <div className="card overflow-x-auto">
            <OrganizationChart value={data} nodeTemplate={nodeTemplate} />
        </div>
    );
}
