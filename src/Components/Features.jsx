import React from 'react';
import BentoCard from "./BentoCard.jsx";
import {TiLocationArrow} from "react-icons/ti";

function Features() {
    return (
        <section className="bg-black pb-52">
            <div  className="container mx-auto px-3 md:px-10">
                <div className="px-5 py-32">
                    <p className="font-circular-web text-lg text-blue-50 ">
                        Into The Metagame Layer
                    </p>
                    <p className="font-circular-web text-lg text-blue-50 opacity-50 max-w-md">
                        Immerse yourself in the ever-expanding universe where a vibrant products converge into a n interconnected overlay experience on your world.
                    </p>
                </div>
                <div className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
                    <BentoCard
                        src="/videos/feature-1.mp4"
                        title={<>radia<b>n</b>t</>}
                        description={"The game of Games App transforming moments across web2 & web3 titles into rewards  (≧▽≦)"} />
                </div>
                <div className="grid gap-7 grid-cols-2 grid-rows-3 h-[135vh]">
                    <div className=" bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
                        <BentoCard
                            title={<>zig<b>m</b>a</>}
                            src={"/videos/feature-2.mp4"}
                            description={"An anime Gaming-inspired NFT colection - IP primed for expansion"}
                        />
                    </div>
                    <div  className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
                        <BentoCard
                            title={<>n<b>e</b>xus</>}
                            src={"/videos/feature-3.mp4"}
                            description={"A Gamified Social hub, adding a new dimension of play to social interaction for web3 communities."}
                        />
                    </div>
                    <div  className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
                        <BentoCard
                            title={<>az<b>u</b>l</>}
                            src={"/videos/feature-4.mp4"}
                            description={"A Cutie patootie Ai Character, adding a new dimension of play to social interaction for gamers😊😘."}
                        />
                    </div>
                    <div className="bento-tilt_2">
                        <div className="flex size-full flex-col justify-between p-5 bg-violet-300">
                            <h1 className="bento-title max-w-64 special-font text-black">
                                <b>M</b>o<b>re</b> <b>c</b>omin<b>g</b> <b>s</b>oon
                            </h1>
                            <TiLocationArrow className="m-5 scale-[5] self-end" />
                        </div>
                    </div>
                    <div className={"bento-tilt_2"}>
                        <video src="/videos/feature-5.mp4" muted autoPlay={true} loop={true} className="size-full object-cover object-center" />
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Features;
