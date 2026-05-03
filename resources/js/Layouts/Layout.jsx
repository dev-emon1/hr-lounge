import Header from "@/Components/Header";
import Sidebar from "@/Components/Sidebar";
import { Link, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import Footer from "../Components/Footer";
import Preloader from "@/Components/Preloader";
import { Inertia } from "@inertiajs/inertia";


export default function Layout({ children }) {
    // console.log('users',permissions)
    //collapse button
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };
    useEffect(() => {
        if (isCollapsed) {
            document.documentElement.setAttribute(
                "data-sidenav-size",
                "default"
            );
            document.documentElement.classList.remove("sidebar-enable");
        } else {
            document.documentElement.setAttribute(
                "data-sidenav-size",
                "condensed"
            );
            // document.documentElement.classList.add('menuitem-active', 'sidebar-enable');
        }
    }, [isCollapsed]);
    

    //theme mode

    const getInitialTheme = () => {
        return localStorage.getItem("theme") === "dark";
    };
    const [isTheme, setIsTheme] = useState(getInitialTheme);

    const toggleTheme = () => {
        setIsTheme((prevTheme) => {
            const newTheme = !prevTheme;
            localStorage.setItem("theme", newTheme ? "dark" : "light");
            return newTheme;
        });
    };

    useEffect(() => {
        document.documentElement.setAttribute(
            "data-bs-theme",
            isTheme ? "dark" : "light"
        );
    }, [isTheme]);

    // For Prealoader
    const [loading, setLoading] = useState(false);
    
    
    useEffect(() => {
        const startLoading = () => setLoading(true);
        const stopLoading = () => setLoading(false);

        // Attach event listeners
        const startListener = Inertia.on("start", startLoading);
        const finishListener = Inertia.on("finish", stopLoading);

        // Cleanup listeners on component unmount
        return () => {
            startListener();
            finishListener();
        };
    }, []);
    

    // const [data, setData] = useState([]);
    // const [loading, setLoading] = useState(true);
    // const [error, setError] = useState(null);

    // useEffect(() => {
    //     fetch('http://localhost:8000/api/generals')
    //     .then(response => response.json())
    //     .then(data => {
    //         setData(data);
    //         setLoading(false);
    //     })
    //     .catch(err => {
    //         setError(err);
    //         setLoading(false);
    //     });
    // }, []);

    // if (loading) return <p>Loading...</p>;
    // if (error) return <p>Error: {error.message}</p>;

    return (
        <div>
            <div className="wrapper">
                <Header
                    toggleTheme={toggleTheme}
                    toggleSidebar={toggleSidebar}
                    ></Header>
                <Sidebar isCollapsed={isCollapsed}></Sidebar>

                <div className="content-page">
                    <div className="content">
                    {loading && <Preloader />}
                        <div className="container-fluid">{children}</div>
                        <Footer></Footer>
                    </div>
                </div>
            </div>
        </div>
    );
}
