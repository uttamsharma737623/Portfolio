'use client';

import React, { useState, useTransition } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { handleEnhanceBio } from '@/app/actions';
import { Sparkles, Download, Loader2 } from 'lucide-react';

const profileImage = PlaceHolderImages.find((img) => img.id === 'profile');

const initialBio = `I’m a Full Stack Web Developer passionate about building beautiful & user-friendly websites. I specialize in React, Next.js, and creating delightful user experiences.`;

export function HeroSection() {
  const [bio, setBio] = useState(initialBio);
  const [enhancedBio, setEnhancedBio] = useState('');
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const onEnhanceBio = () => {
    startTransition(async () => {
      const result = await handleEnhanceBio(bio);
      if (result.success && result.enhancedBio) {
        setEnhancedBio(result.enhancedBio);
        setDialogOpen(true);
      }
    });
  };

  return (
    <section className="bg-background/80 py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
              Hi, I'm <span className="text-primary">Rahul</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              A <span className="font-semibold text-primary/90">Full Stack Web Developer</span> dedicated to crafting elegant and powerful web solutions.
            </p>
            <div className="mt-8 w-full">
              <div className="relative">
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={4}
                  className="w-full text-base pr-20"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={onEnhanceBio}
                  disabled={isPending}
                  aria-label="Enhance bio with AI"
                >
                  {isPending ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Sparkles className="h-5 w-5 text-primary" />
                  )}
                </Button>
              </div>
            </div>
            <div className="mt-8 flex gap-4">
              <Button size="lg" asChild>
                <a href="#projects">View My Work</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </a>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={400}
                height={400}
                data-ai-hint={profileImage.imageHint}
                className="rounded-full border-4 border-primary/50 shadow-xl object-cover aspect-square"
                priority
              />
            )}
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enhanced Bio Suggestion</DialogTitle>
            <DialogDescription>
              Here's an AI-powered suggestion to make your bio stand out.
            </DialogDescription>
          </DialogHeader>
          <p className="py-4 text-muted-foreground">{enhancedBio}</p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDialogOpen(false);
              }}
            >
              Close
            </Button>
            <Button
              onClick={() => {
                setBio(enhancedBio);
                setDialogOpen(false);
              }}
            >
              Use this Bio
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
