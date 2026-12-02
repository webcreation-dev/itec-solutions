import FaqTwo from "@/components/pages/faq/layouts/FaqTwo";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Politique de confidentialité | BETEC",
    description: "Politique de confidentialité du site BETEC.",
};

const page = () => {
    return <FaqTwo />;
};

export default page;
