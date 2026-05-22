import React from 'react';
import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
const HeroSection = () => {
    const steps = [
        { title: "Upload PDF", description: "Add your book file" },
        { title: "AI Processing", description: "We analyze the content" },
        { title: "Voice Chat", description: "Discuss with AI" },
    ];
    return (
        <section className="library-hero-card wrapper">
            <div className="library-hero-content">
                <div className="library-hero-text">
                    <h1 className="library-hero-title">Your Library</h1>
                    <p className="library-hero-description">
                        Convert your books into interactive AI conversations.
                        <br />
                        Listen, learn, and discuss your favorite reads.
                    </p>
                    <Link href="/books/new" className="library-cta-primary">
                        <Plus className="size-5" aria-hidden="true" />
                        <span>Add new book</span>
                    </Link>
                </div>

                <div className="library-hero-illustration-desktop">
                    <Image
                        src="/assets/hero-illustration.png"
                        alt="Vintage books, globe, and desk lamp"
                        width={380}
                        height={300}
                        priority
                        className="library-hero-image"
                    />
                </div>

                <div className="library-steps-card">
                    {steps.map((step, index) => (
                        <div className="library-step-item" key={step.title}>
                            <span className="library-step-number">{index + 1}</span>
                            <div>
                                <h2 className="library-step-title">{step.title}</h2>
                                <p className="library-step-description">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
