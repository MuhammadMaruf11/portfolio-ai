import React from 'react';
import { getProfile, getExperience, getEducation, getTechnologies, getProjects } from '@/lib/cms/store';
import { ResumeClient } from '@/components/resume/ResumeClient';

export const revalidate = 0;

export const metadata = {
  title: 'Resume & Curriculum Vitae | Muhammad Maruf',
  description:
    'Web-based, printable, and downloadable resume for Muhammad Maruf, Frontend-focused Full-Stack Web & Mobile Application Developer.',
};

export default async function ResumePage() {
  const profile = await getProfile();
  const experience = await getExperience();
  const education = await getEducation();
  const technologies = await getTechnologies();
  const allProjects = await getProjects();
  const featuredProjects = allProjects.filter((p) => p.featured || p.starred).slice(0, 6);

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 pb-28 border-b border-border transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ResumeClient
          profile={profile}
          experience={experience}
          education={education}
          technologies={technologies}
          projects={featuredProjects}
        />
      </div>
    </div>
  );
}
