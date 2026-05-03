import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Head, usePage } from "@inertiajs/react";

export default function Dashboard() {
    const {translations,flash} = usePage().props;
    // console.log(translations)
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Super Admin Dashboard" ></Head>
           <div className="row text-center p-4">
                {/* <h1>{user.name} Dashboard</h1> */}
                <h2> {translations.title}</h2>

           </div>
        </Layout>
    );
}
