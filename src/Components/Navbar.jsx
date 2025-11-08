import React, { useEffect, useRef, useState } from 'react';
import Button from "./Button.jsx";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";
import gsap from "gsap";

function Navbar() {git
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const [isIndicatorActive, setIsIndicatorActive] = useState(false);
    const [isNavVisible, setIsNavVisible] = useState(true);

    const navItems = ['Nexus', 'Vault', 'Prologue', 'About', 'Contact'];

    const navbarContainerRef = useRef(null);
    const audioElementRef = useRef(null);
    const lastScrollYRef = useRef(0); // ✅ Replaces useState for performance
    const { y: currentScrollY } = useWindowScroll();

    const toggleAudioElement = () => {
        setIsAudioPlaying((prev) => !prev);
        setIsIndicatorActive((prev) => !prev);
    };

    useEffect(() => {
        if (isAudioPlaying) {
            audioElementRef.current?.play();
        } else {
            audioElementRef.current?.pause();
        }
    }, [isAudioPlaying]);

    useEffect(() => {
        const navElement = navbarContainerRef.current;
        if (!navElement) return;

        if (currentScrollY === 0) {
            setIsNavVisible(true);
            navElement.classList.remove("floating-nav");
        } else if (currentScrollY > lastScrollYRef.current) {
            setIsNavVisible(false);
            navElement.classList.add("floating-nav");
        } else if (currentScrollY < lastScrollYRef.current) {
            setIsNavVisible(true);
            navElement.classList.add("floating-nav");
        }

        lastScrollYRef.current = currentScrollY;
    }, [currentScrollY]);

    useEffect(() => {
        const navElement = navbarContainerRef.current;
        if (!navElement) return;

        gsap.to(navElement, {
            y: isNavVisible ? 0 : -100,
            opacity: isNavVisible ? 1 : 0,
            duration: 0.2,
            ease: "power2.inOut"
        });
    }, [isNavVisible]);

    return (
        <div
            ref={navbarContainerRef}
            className="fixed inset-x-0 top-4 z-50 h-16 transition-all duration-700 border-none sm:inset-x-6"
        >
            <header className="absolute top-1/2 w-full -translate-y-1/2">
                <nav className="flex items-center justify-between size-full p-4">
                    <div className="flex items-center gap-7">
                        <img src="/img/logo.png" alt="logo" className="w-10 h-10 rounded-full" />
                        <Button
                            id="product-button"
                            title="Product"
                            righticon={<TiLocationArrow className="hidden md:flex" />}
                            containerClass="bg-blue-50 md:flex justify-center items-center gap-1"
                        />
                    </div>

                    <div className="flex items-center h-full">
                        <div className="hidden md:flex items-center gap-6">
                            {navItems.map((navItem) => (
                                <a
                                    key={navItem}
                                    href={`#${navItem.toLowerCase()}`}
                                    className="nav-hover-btn"
                                >
                                    {navItem}
                                </a>
                            ))}
                            <button
                                className="flex items-center space-x-0.5"
                                onClick={toggleAudioElement}
                            >
                                <audio
                                    ref={audioElementRef}
                                    src="/audio/loop.mp3"
                                    className="hidden"
                                    loop
                                />
                                {[1, 2, 3, 4].map((bar) => (
                                    <div
                                        key={bar}
                                        className={`indicator-line ${isIndicatorActive ? 'active' : ''}`}
                                        style={{ animationDelay: `${bar * 0.1}s` }}
                                    />
                                ))}
                            </button>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    );
}

export default Navbar;
