'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

const stats = [
    { value: '14+', label: 'Years of Excellence' },
    { value: '250+', label: 'Engineers On Board' },
    { value: '1000+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Retention' }
];

export function CinematicHero() {
    const sectionRef = useRef(null);
    const glowRef = useRef(null);
    const frameRef = useRef(0);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const section = sectionRef.current;
        if (!section) return;

        const onPointerMove = (event) => {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = requestAnimationFrame(() => {
                const el = glowRef.current;
                if (!el) return;
                const rect = section.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                el.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 50%))`;
            });
        };

        section.addEventListener('pointermove', onPointerMove, { passive: true });
        return () => {
            section.removeEventListener('pointermove', onPointerMove);
            cancelAnimationFrame(frameRef.current);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="hero-bleed relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#06070d] text-white"
        >
            {/* Background stage */}
            <div aria-hidden="true" className="absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(242,107,29,0.22),transparent_65%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_110%,rgba(43,220,210,0.12),transparent_60%)]" />
                <div className="hero-orb hero-orb-amber" />
                <div className="hero-orb hero-orb-teal" />
                <div
                    ref={glowRef}
                    className="pointer-events-none absolute left-0 top-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(242,107,29,0.10),transparent_70%)] blur-2xl"
                />
                <div className="absolute inset-0 opacity-25 mix-blend-soft-light [background-image:url('/images/noise.png')]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_50%,transparent_55%,rgba(3,4,8,0.9))]" />
            </div>

            {/* Content */}
            <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-24 text-center sm:px-12">
                <p className="hero-fade-up flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#f2954f] [--hero-delay:0.05s]">
                    <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#f26b1d]" />
                    Soft Suave
                    <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#f26b1d]" />
                </p>

                <h1 className="hero-fade-up mt-6 max-w-4xl text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl [--hero-delay:0.2s]">
                    Engineering digital experiences that{' '}
                    <span className="bg-gradient-to-r from-[#ffb347] via-[#f26b1d] to-[#ff5e3a] bg-clip-text text-transparent">
                        move people
                    </span>
                    .
                </h1>

                <p className="hero-fade-up mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-neutral-300 sm:text-xl [--hero-delay:0.35s]">
                    From ambitious startups to global enterprises, Soft Suave builds world-class web and mobile products
                    with dedicated teams that feel like your own.
                </p>

                <div className="hero-fade-up mt-10 flex flex-col items-center gap-4 sm:flex-row [--hero-delay:0.5s]">
                    <Link
                        href="#contact"
                        className="btn !rounded-full !bg-[#f26b1d] !px-8 !py-4 !text-base !text-white shadow-[0_0_40px_rgba(242,107,29,0.35)] transition-transform hover:!bg-[#ff7c30] hover:scale-[1.03]"
                    >
                        Start Your Project
                    </Link>
                    <Link
                        href="#services"
                        className="btn !rounded-full !border !border-white/20 !bg-white/5 !px-8 !py-4 !text-base !text-white backdrop-blur-sm transition-colors hover:!bg-white/10"
                    >
                        Explore Services
                    </Link>
                </div>

                <dl className="hero-fade-up mt-16 grid w-full max-w-3xl grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 sm:grid-cols-4 [--hero-delay:0.65s]">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center gap-1">
                            <dt className="order-2 text-xs uppercase tracking-widest text-neutral-400">{stat.label}</dt>
                            <dd className="order-1 text-3xl font-bold text-white sm:text-4xl">{stat.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Scroll cue */}
            <div
                aria-hidden="true"
                className="hero-fade-up absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-neutral-500 [--hero-delay:0.9s]"
            >
                <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
                <span className="hero-scroll-cue block h-10 w-px bg-gradient-to-b from-neutral-500 to-transparent" />
            </div>
        </section>
    );
}
