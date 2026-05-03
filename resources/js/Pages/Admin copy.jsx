import Layout from "@/Layouts/Layout";
import { Head, Link, usePage } from "@inertiajs/react";
import Profile from "@/Components/OrgChart"
import OrgChart from "@/Components/OrgCard"
import Org from "@/Components/OrgTree"

export default function Admin() {
    const { translations } = usePage().props;
    // console.log("per",notifications)

    // useEffect(() => {
    //     fetch('http://127.0.0.1:8000/api/company_heirarchy', {
    //         method: 'GET',
    //         credentials: 'include', // Include credentials if needed
    //         headers: {
    //             'Accept': 'application/json'
    //         }
    //     })
    //     .then(response => {
    //         if (!response.ok) {
    //             throw new Error('Failed to fetch data');
    //         }
    //         return response.json();
    //     })
    //     .then(data => console.log("Fetched data:", data))
    //     .catch(error => console.error('Error:', error));
    // }, []); 
    return (
        <Layout>
            <Head title="Admin Dashboard"></Head>
            <div className="row text-center p-4 w-50 m-auto">
                {/* <h1>{user.name} Dashboard</h1> */}
                <h2> {translations.title}</h2>
                {/* <Org/> */}

            </div>
                {/* <OrgChart/> */}
        </Layout>
    );
}
