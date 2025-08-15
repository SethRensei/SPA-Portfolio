import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';

export const Navbar = () => {
    const [scrolling, setScrolling] = useState(false);
    const [isOpenMenu, setIsOpenMenu] = useState(false);
    const navItem = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Skills", href: "#skills" },
        { name: "Contact", href: "#contact" }
    ];
    useEffect(() => {
        const handleScroll = () => {
            setScrolling(window.screenY > 10);            
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll)
    }, []);
    return (
        <nav className={cn("fixed w-full z-40 transition-all duration-300", 
            scrolling ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
        )}>
            <div className="container flex items-center justify-between">
                <a href="/" className='text-xl font-bold text-primary flex items-center'>
                    <span className='relative z-10'>
                        <span className='text-glow text-foreground'>My</span> Portfolio
                    </span>
                </a>
                {/* large screen Navbar */}
                <div className='hidden md:flex space-x-8'>
                    {navItem.map((item, key) => (
                        <a key={key} href={item.href} className='text-foreground/80 hover:text-primary transition-colors duration-300'>{item.name}</a>
                    ))}
                </div>
                {/* small screen Navbar */}
                <button className='cursor-pointer z-50 md:hidden text-foreground p-2'
                    onClick={() => setIsOpenMenu((prev) => !prev)}>
                    {isOpenMenu ? <X size={24} /> : <Menu size={24} />}
                </button>
                <div className={cn("fixed inset-0 bg-background/95 background-blur-md z-40 flex flex-col items-center justify-center",
                    "transition-all duration-300 md:hidden",
                    isOpenMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}>
                    <div className='flex flex-col space-y-8 text-xl'>
                        {navItem.map((item, key) => (
                            <a key={key} href={item.href}
                                className='text-foreground/80 hover:text-primary transition-colors duration-300'
                                onClick={()=>setIsOpenMenu(false)}
                            >{item.name}</a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    )
}