import React from "react";
import ProjectGalleryPage from "@/components/organisms/ProjectGalleryPage";
import { gameProjects } from "@/data/projects";

export default function ProjectGamePage() {
  return <ProjectGalleryPage projects={gameProjects} />;
}
