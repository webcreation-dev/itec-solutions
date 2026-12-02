import { SmartLink } from "@/components/common";
import { HeroArrowRightIcon } from "@/svg";

const ArchitectureAbout = () => {
    return (
        <div className="al-about-archi-area p-relative z-index-1 pt-150 pb-150">
            <img className="al-about-archi-shape d-none d-xl-block" src="/assets/img/update/about/archi/bg.png" alt="about" />
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xxl-6 col-xl-8 col-lg-10 col-12">
                        <div className="al-section-archi-title-wrapper  mb-50">
                            <h2 className="al-section-archi-title mb-20 text-uppercase  tp_fade_anim" data-delay=".3"><span className="ml-30">notre</span><br /> vision</h2>
                            <div className="row">
                                <div className="col-md-3 col-12">
                                    <span className="al-section-archi-subtitle tp_fade_anim" data-delay=".4">01 - BETEC</span>
                                </div>
                                <div className="col-md-9 col-12">
                                    <div className="al-section-archi-content ml-55 tp_fade_anim" data-delay=".5">
                                        <p className="">BETEC réunit sous un même toit les études de structure, de fluides (électricité, plomberie) et de thermique, la construction et le développement immobilier.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container container-1750">
                <div className="row gx-50">
                    <div className="col-lg-7 custom-column-1">
                        <div className="row gx-50">
                            <div className="col-lg-6 col-md-6">
                                <div className="al-about-archi-thumb height-1 fix mb-80">
                                    <img data-speed=".8" className="img-cover w-100" src="/assets/img/update/about/archi/1.jpg" alt="about" />
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6 mb-80">
                                <div className="al-about-archi-thumb height-1 fix">
                                    <img data-speed=".8" className="img-cover w-100" src="/assets/img/update/about/archi/2.jpg" alt="about" />
                                </div>
                            </div>
                            <div className="col-lg-12">
                                <div className="al-about-archi-content-wrapper ml-200 mr-100 tp_fade_anim" data-delay=".4">
                                    <p className="al-about-archi-para mb-35">Né du rapprochement d&apos;ITEC et d&apos;un bureau d&apos;études spécialisé en fluides et en thermique, BETEC offre un interlocuteur unique, de l&apos;étude initiale à la livraison. Des plans coordonnés entre les disciplines, moins d&apos;aléas sur le chantier et des bâtiments plus performants, adaptés à leur territoire.</p>
                                    <SmartLink className="al-about-archi-link tp-left-right" href="/vision">En savoir plus{" "}
                                        <span className="tp-arrow-angle">
                                            <HeroArrowRightIcon />
                                        </span>
                                    </SmartLink>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5 custom-column-2">
                        <div className="al-about-archi-thumb height-2 fix">
                            <img data-speed=".8" className="img-cover w-100" src="/assets/img/update/about/archi/3.jpg" alt="about" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArchitectureAbout;
