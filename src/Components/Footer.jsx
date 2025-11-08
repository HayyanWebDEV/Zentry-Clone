import React from 'react';
import { FaDiscord, FaGithub, FaInstagram, FaFacebook } from 'react-icons/fa';

function Footer() {
    const links = [
        { href: 'https://discord.com', icon: <FaDiscord /> },
        { href: 'https://github.com', icon: <FaGithub /> },
        { href: 'https://instagram.com', icon: <FaInstagram /> },
        { href: 'https://facebook.com', icon: <FaFacebook /> },
    ];

    return (
        <footer className="w-screen bg-violet-300 text-black py-3 mt-2.5">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-2">
                <p className="text-center text-4xl  text-black nav-hover-btn md:text-left">
                    @M.Hayyan 2025. All rights not reserved, You can take some.
                </p>

                <div className="flex justify-center gap-4">
                    {links.map(({ href, icon }) => (
                        <a
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-4xl text-black transition-colors duration-500 hover:text-white"
                        >
                            {icon}
                        </a>
                    ))}
                </div>

                <a
                    target="_blank"
                    href="https://creations.mtdv.me/videos/hayyyyan"
                    className="text-4xl text-center hover:underline"
                >
                    Privacy Policy
                </a>
            </div>
        </footer>
    );
}

export default Footer;
