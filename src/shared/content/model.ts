import { caseStudies, type CaseStudy, type ProjectId } from "../../entities/project/model/case-studies";
import { projects, type Project } from "../../entities/project/model/projects";
import { home } from "./home";

export type Content = {
  home: typeof home;
  projects: Project[];
  studies: Record<ProjectId, CaseStudy>;
};

export const defaults: Content = { home, projects, studies: caseStudies };
