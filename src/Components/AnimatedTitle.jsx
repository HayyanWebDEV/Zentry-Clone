import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

function AnimatedTitle({ title, containerClass }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'center center',
                    toggleActions: 'play none none reverse',
                },
            });

            tl.fromTo(
                '.animated-word',
                {
                    opacity: 0,
                    transform: 'translate3d(0,20px,0) rotateX(90deg)',
                },
                {
                    opacity: 1,
                    transform: 'translate3d(0,0,0) rotateX(0deg)',
                    ease: 'power2.inOut',
                    stagger: 0.1,
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className={`animated-title ${containerClass}`}>
            {title.split('<br />').map((line, i) => (
                <div key={i} className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3">
                    {line.split(' ').map((word, index) => (
                        <span
                            key={index}
                            className="animated-word"
                            dangerouslySetInnerHTML={{ __html: word }}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}

export default AnimatedTitle;
