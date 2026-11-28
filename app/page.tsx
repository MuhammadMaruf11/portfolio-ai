import React from 'react';
import { getProfile, getProjects, getTechnologies, getExperience } from '@/lib/cms/store';
import { Hero } from '@/components/home/Hero';
import { HorizontalProjectStory } from '@/components/home/HorizontalProjectStory';
import { EngineeringArchitectureMap } from '@/components/home/EngineeringArchitectureMap';
import { ExperienceSummary } from '@/components/home/ExperienceSummary';
import { HomeContactSection } from '@/components/home/HomeContactSection';
import { ScrollProgressRail } from '@/components/motion/ScrollProgressRail';

export const revalidate = 0; // Server component with real-time CMS synchronization

export default async function HomePage() {
  const profile = await getProfile();
  const allProjects = await getProjects({ onlyPublished: true });
  const featuredProjects = allProjects.filter((p) => p.featured);
  const technologies = await getTechnologies();
  const experience = await getExperience();

  const showcaseList = featuredProjects.length > 0 ? featuredProjects : allProjects;

  return (
    <div id="home-page" className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <ScrollProgressRail />

      {/* 01 · Hero: 3D WebGL Spatial Scene & Engineer Studio */}
      <Hero profile={profile} featuredProjects={showcaseList} />

      {/* 02 · Flagship Architecture: Selected Systems in Focus */}
      <HorizontalProjectStory projects={showcaseList} />

      {/* 03 · Technical Architecture & Stack: Interactive 3D Topology */}
      <EngineeringArchitectureMap technologies={technologies} />

      {/* 04 · Career Record: Work History & Experience */}
      <ExperienceSummary experience={experience} />

      {/* 05 · Direct Inquiry: Let's discuss your next engineering project */}
      <HomeContactSection profile={profile} />
    </div>
  );
}
