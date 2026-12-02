import Faq from "@/components/pages/faq/layouts/Faq";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mentions légales | BETEC",
    description: "Mentions légales du site BETEC.",
};

const page = () => {
    return <Faq />;
};

export default page;
