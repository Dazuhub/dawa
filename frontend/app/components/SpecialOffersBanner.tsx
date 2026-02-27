import Link from 'next/link';
import Image from 'next/image';

export default function SpecialOffersBanner() {
    return (
        <section className="w-full max-w-7xl mx-auto px-6 mb-16">
            {/* The Black Banner */}
            <div className="bg-black rounded-lg w-full flex flex-col md:flex-row items-center justify-between p-4 md:p-6 lg:p-8 xl:px-12 relative overflow-hidden text-white shadow-md">

                {/* Left Side: Logo & Text */}
                <div className="flex flex-col mb-4 md:mb-0 z-10">
                    <div className="text-3xl md:text-5xl font-extrabold tracking-tight mb-1 flex items-baseline">
                        DAWA <span className="text-primary ml-2">RX</span>
                    </div>
                    <div className="text-xs md:text-sm tracking-wide opacity-90 font-medium">
                        Pharmacy Health Beauty
                    </div>
                </div>

                {/* Center: Delivery Graphic & Free Delivery Badge */}
                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 z-10 w-full md:w-auto relative justify-center my-4 md:my-0">
                    {/* Delivery Rider (using an emoji placeholder or generic icon for now, 
                ideally would be an svg graphic resembling the rider) */}
                    <div className="hidden lg:flex w-24 h-24 bg-[#543080] rounded-full items-center justify-center -mr-10 z-20 shadow-lg border-2 border-[#6b429c]">
                        <span className="text-5xl transform scale-x-[-1]">🛵</span>
                    </div>

                    {/* Pill Shape Badge */}
                    <div className="flex items-stretch rounded-full overflow-hidden shadow-lg border-2 border-white/20 h-10 md:h-12 lg:h-14 min-w-[280px] md:min-w-[320px]">
                        <div className="bg-[#ffc600] text-black font-black italic px-4 md:px-6 lg:px-8 flex items-center justify-center text-lg md:text-xl lg:text-2xl skew-x-[-10deg] -ml-2 w-1/2">
                            <span className="skew-x-[10deg]">FREE</span>
                        </div>
                        <div className="bg-[#8cc048] text-white font-black italic px-4 md:px-6 lg:px-8 flex items-center justify-center text-lg md:text-xl lg:text-2xl skew-x-[-10deg] -mr-2 w-1/2 relative">
                            <span className="skew-x-[10deg] text-shadow-sm">DELIVERY</span>
                            {/* Speed lines */}
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[80%] flex flex-col gap-1 w-8">
                                <div className="h-1 bg-[#8cc048] skew-x-[-45deg] rounded"></div>
                                <div className="h-1 bg-[#8cc048] skew-x-[-45deg] rounded w-6"></div>
                                <div className="h-1 bg-[#8cc048] skew-x-[-45deg] rounded w-4"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Minimum Order Text */}
                <div className="flex flex-col items-center md:items-end text-center md:text-right z-10 mt-4 md:mt-0">
                    <span className="text-lg md:text-xl lg:text-2xl font-medium mb-1">For orders</span>
                    <span className="text-xl md:text-2xl lg:text-3xl font-black">
                        above <span className="text-[#ffc600]">Ksh 2,500*</span>
                    </span>
                </div>
            </div>

        </section>
    );
}
