"use client";
import { SecondaryOffcanvas } from "@/components/common";
import headerMenuData from "@/data/menu-rendered/menu-data";
import { useStickyHeader } from "@/hooks";
import useGlobalContext from "@/hooks/useContext";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ArrowRight = ({ size = 13 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

const MenuIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
);

/* Barre de navigation « verre » : transparente sur le hero de l'accueil, bleu marine ailleurs. */
const ArchitectureHeader = () => {
    const { toggleSecondarySidebar } = useGlobalContext();
    const isSticky = useStickyHeader(80);
    const pathname = usePathname();
    const onHero = pathname === "/";

    const isActive = (link: string) => (link === "/" ? pathname === "/" : pathname?.startsWith(link));

    return (
        <>
            <header className={`betec-header ${onHero ? "is-on-hero" : "is-solid"} ${isSticky ? "is-sticky" : ""}`}>
                <div className="betec-navbar">
                    <Link href="/" className="betec-navbar__logo" aria-label="Accueil">
                        <Image
                            width={640}
                            height={306}
                            src="/assets/img/logo/betec-logo.png"
                            alt="BETEC – Bureau d’études techniques & construction"
                            priority
                        />
                    </Link>
                    <nav className="betec-navbar__links" aria-label="Menu principal">
                        {headerMenuData.map((item) => (
                            <Link
                                key={item.id}
                                href={item.link}
                                className={`betec-navbar__link ${isActive(item.link) ? "is-active" : ""}`}
                            >
                                {item.title}
                            </Link>
                        ))}
                    </nav>
                    <div className="betec-navbar__actions">
                        <Link href="/contact" className="betec-btn betec-btn--orange betec-navbar__cta" aria-label="Discutons">
                            <span className="betec-btn__label">Discutons</span>
                            <span className="betec-btn__dot"><ArrowRight /></span>
                        </Link>
                        <button
                            type="button"
                            className="betec-navbar__burger"
                            onClick={toggleSecondarySidebar}
                            aria-label="Ouvrir le menu"
                        >
                            <MenuIcon />
                        </button>
                    </div>
                </div>
            </header>
            <SecondaryOffcanvas />
        </>
    );
};

export default ArchitectureHeader;
