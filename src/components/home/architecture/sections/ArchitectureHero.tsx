"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const DURATION = 6000;

const heroSlides = [
    {
        image: "/assets/projets/umami.webp",
        title: ["De l’étude", "à la réalisation,", "la maîtrise de vos "],
        highlight: "projets",
        text: "Ingénierie, construction et suivi de travaux : une équipe unique pour porter vos projets en France et en Afrique de l’Ouest.",
        project: "Umami · Genève",
        cta: "Découvrir nos références",
        href: "/references",
    },
    {
        image: "/assets/projets/collonges%20sous%20saleves.jpg",
        title: ["Structure, fluides,", "thermique : tout", "sous un même "],
        highlight: "toit",
        text: "Électricité, plomberie, confort thermique et performance énergétique, coordonnés avec la structure dès la conception.",
        project: "Nouveau · Études fluides & thermique",
        cta: "Découvrir le pôle",
        href: "/fluides-thermique",
    },
    {
        image: "/assets/projets/st%20joriz.jpg",
        title: ["Des bâtiments", "pensés pour", "durer "],
        highlight: "longtemps",
        text: "Nos bureaux d’études conçoivent des ouvrages robustes, économes et adaptés à leur territoire.",
        project: "TAO · Saint-Jorioz",
        cta: "Notre ingénierie",
        href: "/ingenierie",
    },
    {
        image: "/assets/projets/ayze%20bonneville.jpg",
        title: ["Construire", "les territoires", "de "],
        highlight: "demain",
        text: "Présents en France, au Sénégal et au Bénin, nous accompagnons promoteurs, collectivités et investisseurs.",
        project: "Privilège · Ayze / Bonneville",
        cta: "Parlons de votre projet",
        href: "/contact",
    },
];

const Icon = ({ d, size = 13 }: { d: string; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
    </svg>
);
const ARROW_RIGHT = "M5 12h14M13 6l6 6-6 6";
const ARROW_LEFT = "M19 12H5M11 6l-6 6 6 6";

const ArchitectureHero = () => {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = heroSlides.length;

    const go = useCallback((dir: number) => setIndex((i) => (i + dir + count) % count), [count]);

    useEffect(() => {
        if (paused) return;
        const t = setTimeout(() => go(1), DURATION);
        return () => clearTimeout(t);
    }, [index, paused, go]);

    return (
        <div className="betec-hero-wrap">
            <section className="betec-hero">
                {heroSlides.map((s, i) => (
                    <div
                        key={s.image}
                        className={`betec-hero__bg ${i === index ? "is-active" : ""}`}
                        style={{ backgroundImage: `url(${s.image})` }}
                    />
                ))}
                <div className="betec-hero__overlay" />

                <div className="container betec-hero__content">
                    {heroSlides.map((s, i) => (
                        <div key={i} className={`betec-hero__slide ${i === index ? "is-active" : ""}`} aria-hidden={i !== index}>
                            <span className="betec-hero__project">{s.project}</span>
                            <h1 className="betec-hero__title">
                                {s.title[0]}
                                <br />
                                {s.title[1]}
                                <br />
                                {s.title[2]}
                                <strong>{s.highlight}</strong>
                            </h1>
                            <p className="betec-hero__text">{s.text}</p>
                            <Link href={s.href} className="betec-btn betec-btn--orange" tabIndex={i === index ? 0 : -1}>
                                <span className="betec-btn__label">{s.cta}</span>
                                <span className="betec-btn__dot"><Icon d={ARROW_RIGHT} /></span>
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="container betec-hero__bar-wrap">
                    <div className="betec-hero__bar">
                        <div className="betec-hero__present">
                            <span>Présents en France · Sénégal · Bénin</span>
                        </div>
                        <div className="betec-hero__controls">
                            <div className="betec-hero__progress">
                                {heroSlides.map((_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        className={`betec-hero__track ${i === index ? "is-active" : ""} ${i < index ? "is-done" : ""}`}
                                        onClick={() => setIndex(i)}
                                        aria-label={`Diapositive ${i + 1}`}
                                    >
                                        <span
                                            key={`${index}-${paused}`}
                                            style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" }}
                                        />
                                    </button>
                                ))}
                            </div>
                            <button type="button" className="betec-hero__ctrl" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Lecture" : "Pause"}>
                                {paused ? (
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
                                ) : (
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
                                )}
                            </button>
                            <button type="button" className="betec-hero__ctrl" onClick={() => go(-1)} aria-label="Précédent">
                                <Icon d={ARROW_LEFT} />
                            </button>
                            <button type="button" className="betec-hero__ctrl" onClick={() => go(1)} aria-label="Suivant">
                                <Icon d={ARROW_RIGHT} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ArchitectureHero;
