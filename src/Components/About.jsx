import React from 'react';
import {useGSAP} from "@gsap/react";
import gsap from 'gsap';
import {ScrollTrigger} from "gsap/all";
import AnimatedTitle from "./AnimatedTitle.jsx";
gsap.registerPlugin(ScrollTrigger);

function About() {

    useGSAP(() => {
        const clipAnimation = gsap.timeline({
            scrollTrigger : {
                trigger: '#clip',
                start: 'center center',
                end: '+=950 center',
                scrub: 1,
                pin: true,
                pinSpacing: true,
            }
        })

        clipAnimation.to( '.mask-clip-path', {
            width: "100vw",
            height: "100vh",
            borderRadius: 0,
        } );
    })

    return (
        <div  id={"about"} className=" min-h-screen w-screen">
            <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
                <h2 className=" font-general text-sm  uppercase md:text-[17px]">
                    Welcome to zentry
                </h2>
                    <AnimatedTitle title={" disc<b>o</b>ver the <br/> world's <br/> l<b>a</b>rgest shared <br/> <b>a</b>dventure"} containerClass={"mt-5 !text-black text-center"} />
                <div className="about-subtext">
                    <p>
                        The Metagame begins-your life,now an epic MMORPG
                    </p>
                    <p>
                        Zentry unites people from Countless games ang platform😍
                    </p>
                </div>
            </div>
            <div className="h-dvh w-screen overflow-hidden" id="clip">
                <div className="mask-clip-path about-image relative">
                    <img
                        src="/img/about.webp"
                        alt="about pic"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
}
export default About;
