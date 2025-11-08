import React, {useEffect, useRef, useState} from 'react';
import Button from "./Button.jsx";
import {TiLocationArrow} from "react-icons/ti";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger} from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function Hero() {

    const [currentIndex, setCurrentIndex] = useState(1);
    const [hasClicked, setHasClicked] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadedVideos, setLoadedVideos] = useState(0);

    const totalVideos = 4;
    const nextVideoRef = useRef(null);

    const handleVideoLoaded = () => {
        setLoadedVideos((prev) => prev + 1);
    }

    const upcomingVideoIndex = (currentIndex % totalVideos) + 1

    function handleMiniVdClick() {
        setHasClicked(true);
        setCurrentIndex(upcomingVideoIndex);
    }

    useEffect(() => {
        if (loadedVideos === totalVideos - 1 ) {
            setIsLoading(false);
        }
    });

    const getVideoSrc = (index) => `/videos/hero-${index}.mp4`;

    useGSAP(() => {
        if (hasClicked) {
            gsap.set('#next-video',{visibility: 'visible'});
            gsap.to('#next-video',{
                transformOrigin: 'center center',
                scale: 1,
                width: '100%',
                height: '100%',
                duration: 1,
                ease: 'power1.inOut',
                onStart: () => nextVideoRef.current.play(),
            });
            gsap.from('#current-video',{
                transformOrigin: 'center center',
                scale: 0,
                duration: 1.5,
                ease: 'power1.inOut',
            });
        }
    },{dependencies:[currentIndex], revertOnUpdate: true});

    useGSAP(() => {
        gsap.set('#video-frame',{
            clipPath: 'polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)',
            borderRadius: '0 0 40% 5%'
        });
        gsap.from('#video-frame',{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            borderRadius: '0 0 0 0',
            ease: 'power1.inOut',
            scrollTrigger: {
                trigger: 'video-frame',
                start: 'middle',
                end: '+=370 middle',
                scrub:true,
            }
        })
    })

    return (<div className="relative h-dvw w-screen overflow-x-idden">
            {isLoading && (
                <div className="flex-center absolute z-[100] w-screen h-dvh overflow-hidden bg-white ">
                    <div className="three-body">
                        <div className="three-body__dot"></div>
                        <div className="three-body__dot"></div>
                        <div className="three-body__dot"></div>
                    </div>
                </div>
            )}
            <div id="video-frame" className="relative rounded-lg overflow-hidden w-screen z-10 h-dvh bg-blue-75">
                <div>
                    <div className="mask-clip-path absolute absolute-center rounded-lg cursor-pointer z-50 size-64 ">
                        <div onClick={handleMiniVdClick}
                             className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in  sm:hover:scale-125 md:hover:scale-150 hover:scale-100 hover:opacity-100">
                            <video
                                ref={nextVideoRef}
                                id="current-video"
                                src={getVideoSrc(upcomingVideoIndex)}
                                loop="true"
                                muted
                                className="size-64 scale-50 origin-center object-cover object-center"
                                onLoadedData={handleVideoLoaded}
                            />
                        </div>
                    </div>
                    <video
                        className="absolute rounded-lg size-64 absolute-center z-20 invisible object-cover object-center"
                        ref={nextVideoRef}
                        id="next-video"
                        src={getVideoSrc(currentIndex)}
                        loop="true"
                        muted
                        onLoadedData={handleVideoLoaded}
                    />
                    <video
                        src={getVideoSrc(currentIndex === totalVideos - 1 ? 1 : currentIndex)}
                        autoPlay
                        loop="true"
                        muted
                        onLoadedData={handleVideoLoaded}
                        className="absolute size-full top-0 left-0 object-cover object-center"
                    />
                </div>
                <h1 className="z-40 special-font absolute bottom-5 right-6 text-blue-75 hero-heading ">
                    g<b>a</b>ming
                </h1>
                <div className="absolute top-0 left-0 size-full z-40 ">
                    <div className="mt-24 px-5 sm:px-10">
                        <h1 className="special-font text-blue-100 hero-heading">
                            redefi<b>n</b>e
                        </h1>

                        <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
                            Enter the Metagame <br/>
                            Unleash the play Economy
                        </p>

                        <Button id="watch-trailer" title="Watch Trailer" lefticon={<TiLocationArrow/>}
                                containerClass="!bg-yellow-300 flex-center gap-1"/>
                    </div>
                </div>
            </div>

            <h1 className=" special-font absolute bottom-5 right-6 text-black hero-heading ">
                g<b>a</b>ming
            </h1>
            <h1 className=" special-font absolute top-24 left-5 lg:left-10 text-black hero-heading ">
                redefine
            </h1>
            <p className="mb-5 max-w-64 absolute sm:left-10 sm:top-[14rem] md:top-[15rem] md:left-10 lg:top-[17rem] lg:left-10 left-6 top-48 font-robert-regular text-black">
                Enter the Metagame <br/>
                Unleash the play Economy
            </p>
        </div>
    );
}

export default Hero;
