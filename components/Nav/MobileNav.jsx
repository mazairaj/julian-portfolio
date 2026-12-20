"use client"

import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from '../ui/sheet'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { CiMenuFries } from 'react-icons/ci'

const links = [
    {
        name: "home",
        path: "/"
    },
    {
        name: "services",
        path: "/services"
    },
    {
        name: "resume",
        path: "/resume"
    },
    {
        name: "work",
        path: "/work"
    },
    {
        name: "contact",
        path: "/contact"
    }
]


const MobileNav = () => {
    const pathname = usePathname()
    
    return (
        <Sheet>
            <SheetTrigger className="flex justify-center items-center" aria-label="Open menu">
                <CiMenuFries aria-hidden="true" className="text-[32px] text-accent"/>
            </SheetTrigger>
            <SheetContent className="flex flex-col">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="mt-32 mb-40 text-center text-2xl">
                    <Link href="/">
                        <span className="text-4xl font-semibold">Julian<span className="text-accent">.</span></span>
                    </Link>
                </div>
                <nav aria-label="Main" className="flex flex-col justify-center items-center gap-8">
                    {links.map((link, index) => (
                        <SheetClose asChild key={index}>
                            <Link 
                                href={link.path} 
                                aria-current={link.path === pathname ? "page" : undefined}
                                className={`${
                                    link.path === pathname &&
                                    "text-accent border-b-2 border-accent"
                                } text-xl capitalize hover:text-accent transition-all`}
                            >
                                {link.name}
                            </Link>
                        </SheetClose>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    )
}

export default MobileNav