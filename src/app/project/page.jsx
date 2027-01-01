import React from "react";
import ProjectGalleryPage from "@/components/organisms/ProjectGalleryPage";
import { webProjects } from "@/data/projects";

export default function ProjectPage() {
  return <ProjectGalleryPage projects={webProjects} />;
}
