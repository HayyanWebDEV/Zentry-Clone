import React from 'react';

function Button( {title, id , lefticon , righticon ,containerClass } ) {
    return (
        <button id={id} className={`group relative z-10 w-fit cursor-pointer rounded-full overflow-hidden py-3 px-7 bg-violet-50 text-black ${containerClass}`}>
            {lefticon}
            <span className={"relative inline-flex overflow-hidden font-general text-xs uppercase"}>
                <div>
                    {title}
                </div>
            </span>
            {righticon}
        </button>
    );
}
export default Button;
