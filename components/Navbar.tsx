'use client'
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';

const navItems = [
    { label: 'Library', href: "/" },
    { label: 'Add New', href: "/books/new" },

]
const Navbar = ({ authControls }: { authControls: React.ReactNode }) => {
    const pathname = usePathname()
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="w-full fixed z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
            <div className="wrapper navbar-height py-4 flex justify-between items-center">
                <Link href={"/"} className='flex min-w-0 items-center gap-2'>
                    <Image src="/assets/logo.png" className='rounded-full' alt='Bookify'
                        width={32} height={32}
                    />
                    <span className="logo-text">
                        Bookify
                    </span>
                </Link>
                <nav className='hidden w-fit items-center gap-7.5 md:flex'>
                    {
                        navItems.map(({ label, href }) => {
                            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href))
                            return (
                                <Link
                                    href={href}
                                    key={label}
                                    className={cn('nav-link-base', isActive ? "nav-link-active" : "text-black hover:opacity-70")}
                                >{label}</Link>
                            )
                        })
                    }
                    <div className="flex gap-7.5 items-center">
                        {authControls}
                    </div>
                </nav>

                <button
                    type="button"
                    className="mobile-menu-button"
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsMenuOpen((current) => !current)}
                >
                    {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
            </div>
            <div
                id="mobile-navigation"
                className={cn("mobile-nav-panel md:hidden", isMenuOpen ? "flex" : "hidden")}
            >
                <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                    {navItems.map(({ label, href }) => {
                        const isActive = pathname === href || (href !== "/" && pathname.startsWith(href))
                        return (
                            <Link
                                href={href}
                                key={label}
                                className={cn('mobile-nav-link', isActive && "mobile-nav-link-active")}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {label}
                            </Link>
                        )
                    })}
                </nav>
                <div className="mobile-auth-controls" onClick={() => setIsMenuOpen(false)}>
                    {authControls}
                </div>
            </div>
        </header>
    );
}

export default Navbar;
