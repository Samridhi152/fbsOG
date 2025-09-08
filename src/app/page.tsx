'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  BrainCircuit,
  Code,
  GanttChartSquare,
  Swords,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Sharpen Your Skills',
    description:
      'Tackle a vast library of coding challenges, from beginner-friendly to expert-level problems.',
    moreInfo:
      'Our extensive problem library covers data structures, algorithms, dynamic programming and more. Great for interviews and skill-building.',
  },
  {
    icon: <Swords className="h-10 w-10 text-primary" />,
    title: 'Engage in Battles',
    description:
      'Challenge friends or compete against others in real-time coding duels.',
    moreInfo:
      'Go head-to-head with other coders in the Battle Arena. Solve under pressure, and let the fastest coder win!',
  },
  {
    icon: <GanttChartSquare className="h-10 w-10 text-primary" />,
    title: 'Climb the Leaderboards',
    description:
      'Participate in contests, earn XP, and gain recognition.',
    moreInfo:
      'Join weekly/monthly contests, earn points, and top global or regional leaderboards.',
  },
];

const FleeingIcon = () => {
  const iconRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fleeDistance = 50;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!iconRef.current || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const iconRect = iconRef.current.getBoundingClientRect();

    const x = e.clientX - containerRect.left;
    const y = e.clientY - containerRect.top;

    const iconCenterX =
      iconRect.left - containerRect.left + iconRect.width / 2;
    const iconCenterY =
      iconRect.top - containerRect.top + iconRect.height / 2;

    const deltaX = x - iconCenterX;
    const deltaY = y - iconCenterY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < fleeDistance * 2) {
      const angle = Math.atan2(deltaY, deltaX);
      const moveX = -Math.cos(angle) * fleeDistance;
      const moveY = -Math.sin(angle) * fleeDistance;

      iconRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
    } else {
      iconRef.current.style.transform = 'translate(0, 0)';
    }
  };

  const handleMouseLeave = () => {
    if (iconRef.current) {
      iconRef.current.style.transform = 'translate(0, 0)';
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <div
        ref={iconRef}
        className="inline-block bg-primary/10 p-4 rounded-full animate-pulse-glow transition-transform duration-300 ease-out"
      >
        <Code className="h-16 w-16 text-primary" />
      </div>
    </div>
  );
};

export default function Page() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <div className="flex flex-col items-center text-center space-y-20 py-16">
      {/* Hero */}
      <header className="space-y-6 max-w-4xl mx-auto">
        <FleeingIcon />
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground leading-tight">
          Welcome to the CodeClash Arena
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          The ultimate platform for competitive programming. Hone your skills,
          challenge your peers, and become a coding legend.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Button asChild size="lg" className="text-lg px-8 py-6">
            <Link href="/join">Get Started for Free</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
            <Link href="/arena">Browse Challenges</Link>
          </Button>
        </div>
      </header>

      {/* Features */}
      <section className="max-w-6xl w-full">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Accordion
              type="single"
              collapsible
              key={index}
              className="w-full"
            >
              <AccordionItem value={`item-${index}`} className="border-none h-full">
                <Card className="bg-card/40 backdrop-blur-lg border-border/30 text-left hover:border-primary transition-all duration-300 flex flex-col h-full">
                  <AccordionTrigger className="p-6 hover:no-underline flex-1 text-left items-start">
                    <div className="flex flex-row items-start gap-4 space-y-0">
                      {feature.icon}
                      <div className="flex-1">
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <p className="text-muted-foreground pt-2 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground">{feature.moreInfo}</p>
                    </div>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            </Accordion>
          ))}
        </div>
      </section>

      {/* Promo */}
      <section className="flex flex-col lg:flex-row items-center justify-center gap-12 max-w-6xl w-full pt-12">
        <Image
          src="https://picsum.photos/500/400"
          alt="Futuristic coding environment"
          width={500}
          height={400}
          data-ai-hint="coding environment"
          className="rounded-lg shadow-2xl w-full max-w-lg object-cover"
        />
        <div className="text-left space-y-4 max-w-md">
          <h2 className="text-4xl font-bold">State-of-the-Art Arena</h2>
          <p className="text-muted-foreground text-lg">
            Our intuitive code editor, real-time feedback, and AI-powered assistant
            provide everything you need to focus on solving problems and improving your skills.
          </p>
          <Button asChild size="lg">
            <Link href="/join">Start Your Journey</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
