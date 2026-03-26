
'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { ReactElement } from 'react';
import { RippleDemo } from '../components/RippleCard';
import OrbittingCircleCard, { OrbitingCirclesDemo } from '../components/OrbitingCirclesCard';
import { CardDemo as FeatureBlockAnimatedCard } from '../components/FeatureBlockAnimatedCard';
import TerminalDemo from '@/components/terminal-demo';
import CardSwapCard from '../components/CardSwapCard';
import WorldMapDemo from '@/components/world-map-demo';


export default function ServiceSection() {
    return (
        <section id="services" className="relative bg-black px-4 py-20 text-white min-h-screen flex items-center">
            {/* background glow */}

            <div className="relative mx-auto max-w-screen w-full">
                {/* Grid */}
                <div className="grid grid-cols-1 gap-6 auto-rows-auto lg:grid-cols-2 lg:auto-rows-[220px]">
                    {/* Tall */}
                    <ServiceCard
                        tall
                        component={<RippleDemo />}
                    />

                    {/* Short */}
                    <ServiceCard
                        component={<OrbitingCirclesDemo />} />

                    {/* Tall */}
                    <ServiceCard
                        tall
                        component={<WorldMapDemo />}
                    />

                    {/* Short */}
                    <ServiceCard
                        component={<TerminalDemo />} />
                </div>
            </div>
        </section>
    );
}

function ServiceCard({
    image,
    tall = false,
    component
}: {
    image?: string;
    tall?: boolean;
    component?: ReactElement
}) {
    return (
        <div
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-[#0D4196]/60 max-h-[250px] md:max-h-full ${tall ? 'min-h-[440px] lg:row-span-2' : 'h-full'
                }`}
        >
            <div className="flex justify-end relative z-20">
                <div className="flex shrink-0 h-10 w-10 items-center justify-center rounded-full bg-[#0D4196]/20 transition group-hover:bg-[#0D4196]">
                    <ArrowUpRight size={18} />
                </div>
            </div>

            {image && (
                <div
                    className={`relative mt-2 w-full overflow-hidden rounded-xl ${tall ? 'h-56' : 'h-40'
                        }`}
                >
                    <Image
                        src={image}
                        alt="Service"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
            )}

            {component &&
                (<div className='relative mt-4 w-full h-full'>{component}</div>)}
        </div>
    );
}