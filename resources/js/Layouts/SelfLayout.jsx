import Header from "@/Components/Header";
import Sidebar from "@/Components/Sidebar";
import SelfSidebar from "@/Components/SelfSidebar";
import { Link, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";

export default function SelfLayout({ children }) {
    // console.log('users',permissions)
    //collapse button
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };
    useEffect(() => {
        if (isCollapsed) {
            document.documentElement.setAttribute('data-sidenav-size', 'default');
            document.documentElement.classList.remove('sidebar-enable');
        } else {
            document.documentElement.setAttribute('data-sidenav-size', 'condensed');
            // document.documentElement.classList.add('menuitem-active', 'sidebar-enable');
        }
    }, [isCollapsed]);

    //theme mode
    const [isTheme, setIsTheme] = useState(false);

    const toggleTheme = () => {
        setIsTheme(!isTheme);
    };
    useEffect(() => {
        if (isTheme) {
            document.documentElement.setAttribute('data-bs-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-bs-theme', 'light');
        }
    }, [isTheme]);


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
                <SelfSidebar
                    isCollapsed={isCollapsed}
                ></SelfSidebar>

                <div className="content-page">
                    <div className="content">
                        <div className="container-fluid">{children}</div>

                        <footer className="footer">
                            <div className="container-fluid">
                                <div className="row">
                                    <div className="col-12 text-center">
                                        © HR Lounge - Developed by{" "}
                                        <b><a href="https://aaconsultingtech.com" target="_blank">A &amp; A Consulting Limited</a></b>
                                    </div>
                                </div>
                            </div>
                        </footer>
                    </div>
                </div>
            </div>

        </div>
    );
}
