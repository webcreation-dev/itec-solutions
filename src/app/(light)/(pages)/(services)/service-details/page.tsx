import ServiceDetails from "@/components/pages/services/layouts/ServiceDetails";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Ingénierie & maîtrise d’œuvre | BETEC",
};

const page = () => {
    return <ServiceDetails />;
};

export default page;
