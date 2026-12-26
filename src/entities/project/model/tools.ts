import {
  siExpo, siFastapi, siGsap, siPrisma, siReact, siRedis, siSwift, siThreedotjs, siVite, siWebgl,
} from "simple-icons";
import { technologies } from "@/shared/lib/technologies";

const tools = [
  ...technologies,
  { ...siReact, title: "React Native", href: "https://reactnative.dev/" },
  { ...siExpo, href: "https://expo.dev/" },
  { ...siFastapi, href: "https://fastapi.tiangolo.com/" },
  { ...siGsap, href: "https://gsap.com/" },
  { ...siPrisma, href: "https://www.prisma.io/" },
  { ...siRedis, href: "https://redis.io/" },
  { ...siSwift, href: "https://www.swift.org/" },
  { ...siThreedotjs, href: "https://threejs.org/" },
  { ...siVite, href: "https://vite.dev/" },
  { ...siWebgl, href: "https://www.khronos.org/webgl/" },
];

export const projectTools = new Map(tools.map((tool) => [tool.title, tool]));
