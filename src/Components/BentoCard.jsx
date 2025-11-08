import React from 'react';

function BentoCard({ title, description, src}) {
    return (
        <div className="relative size-full">
            <video
                src={src}
                loop={true}
                autoPlay={true}
                muted={true}
                className="absolute top-0 left-0 size-full object-cover object-center"
            />
            <div className="relative z-10 size-full p-5 text-blue-50 flex flex-col justify-between">
                <div>
                    <h1 className="bento-title special-font">{title}</h1>
                    {description && <p className="text-xs mt-3 max-w-64 md:text-base">{description}</p>}
                </div>
            </div>
        </div>
    );
}

export default BentoCard;
