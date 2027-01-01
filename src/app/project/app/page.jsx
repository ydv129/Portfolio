import React from "react";
import ProjectGalleryPage from "@/components/organisms/ProjectGalleryPage";
import { appProjects } from "@/data/projects";

export default function ProjectAppPage() {
  return <ProjectGalleryPage projects={appProjects} />;
}
