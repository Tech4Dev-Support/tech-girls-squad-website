import FourWaysSlider from "./FourWaysSlider";



export default function FourWays() {
    return (
        <section
            id="get_involved"
            className="scroll-mt-20 bg-section px-6 md:px-16 py-10 md:py-20 flex flex-col items-start gap-6 md:gap-12 overflow-hidden">

            <div className="flex flex-col gap-4 md:gap-6">
                <h2 className="font-fredoka text-2xl md:text-4xl font-bold text-dark leading-[normal]">
                    Four ways to help more girls discover what's possible
                </h2>

                <p className="font-manrope text-foreground text-base md:text-lg tracking-[0.02em] leading-[1.5] md:leading-[1.4] md:max-w-202.75">
                    <span className="md:hidden">
                        Whether you’re supporting a school, funding future volumes or partnering with us,
                        you help more girls discover STEM.
                    </span>
                    <span className="hidden md:inline">
                        Every girl deserves the opportunity to discover what's possible through STEM.
                        Whether you are supporting a school, funding future volumes,
                        or partnering with us, your contribution helps more girls access stories
                        that inspire curiosity, confidence, and new possibilities.
                    </span>
                </p>
            </div>

            <FourWaysSlider />

        </section>
    )
}
