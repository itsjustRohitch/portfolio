"use client";

import React, { useState } from "react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import { CursorProvider } from "./CursorContext";
import { TelemetryCursor } from "./TelemetryCursor";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { FooterSection } from "./FooterSection";
import { MiniRohitDrawer } from "./MiniRohitDrawer";
import { ProjectCaseStudyModal } from "./ProjectCaseStudyModal";

export function PortfolioShell() {
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const handleSelectProjectById = (projectId: string) => {
    const match = PROJECTS.find((p) => p.id === projectId);
    if (match) {
      setSelectedProject(match);
    }
  };

  return (
    <CursorProvider>
      <TelemetryCursor />
      <Navbar onOpenChat={() => setChatOpen(true)} />
      <main>
        <HeroSection
          onOpenChat={() => setChatOpen(true)}
          onSelectProjectById={handleSelectProjectById}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
      </main>
      <FooterSection onOpenChat={() => setChatOpen(true)} />
      <MiniRohitDrawer open={chatOpen} onClose={() => setChatOpen(false)} />
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </CursorProvider>
  );
}
