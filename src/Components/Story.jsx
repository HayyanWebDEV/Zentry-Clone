import React, {useRef} from 'react';
import AnimatedTitle from "./AnimatedTitle.jsx";
import gsap from "gsap";
import Button from "./Button.jsx";
import {RoundedCorner} from "./RoundedCorner.jsx";

function Story() {
    const frameRef = useRef(null);
    const handleMouseleave = () => {
        const element = frameRef.current;

        gsap.to(element, {
            duration: 0.3,
            rotateX: 0, rotateY: 0,
            ease: 'power1.inOut',
        })
    }
    const handleMouseMove = (e) => {
        const {clientX, clientY} = e;
        const element = frameRef.current;

        if (!element) return;

        const rect = element.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(element, {
            duration: 0.3,
            rotateX, rotateY,
            transformPerspective: 500,
            ease: 'power1.inOut',
        })
    }
    return (
        <section id={"story"} className={"min-h-dvh w-screen bg-black text-blue-50"}>
            <div className={"flex flex-col size-full items-center py-10 pb-24"}>
                <p className={"font-general text-sm uppercase md:text-[10px]"}>
                    the multiversal ip world
                </p>
                <div className={"relative size-full"}>
                    <AnimatedTitle
                        title={"The St<b>o</b>ry of <br /> <b>a</b> <b>h<b/>idden real<b>m</b>"}
                        story={"#story"}
                        containerClass={"mt-5 pointer-events-none mix-blend-difference relative z-10"}/>
                    <div className={"story-img-container"}>
                        <div className={"story-img-mask"}>
                            <div className={"story-img-content"}>
                                <img
                                    onMouseMove={handleMouseMove}
                                    onMouseLeave={handleMouseleave}
                                    onMouseEnter={handleMouseleave}
                                    onMouseUp={handleMouseleave}
                                    src={"/img/entrance.webp"}
                                    alt="entrance img"
                                    ref={frameRef}
                                    className={"object-contain"}/>
                            </div>
                        </div>
                         <RoundedCorner />
                    </div>
                </div>
                <div className={"-mt-80 flex w-full  justify-center md:-mt-64 md:justify-end md:me-44"}>
                    <div className={"flex flex-col h-full w-fit items-center md:items-start"}>
                        <p className="mt-3 max-w-sm text-center font-circular-web text-violet-50 md:text-start">
                            Where realms converge, lies Zentry and the boundless pillar.
                            Discover its secrets and shape your fate amidst infinite
                            opportunities.
                        </p>
                        <Button id={"realm-btn"} title="Discover Prolouge" containerClass={"mt-5"} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Story;
