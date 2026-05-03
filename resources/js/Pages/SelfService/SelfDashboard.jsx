import SelfLayout from "@/Layouts/SelfLayout";
import { Head, Link, usePage} from "@inertiajs/react";

export default function SelfDashboard() {

    return (
        <SelfLayout>
            <Head title="Self Service"></Head>
            <h1 className="text-center">Self Service Dashboard</h1>
        </SelfLayout>
    );
}

