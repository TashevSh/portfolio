"use client";

import { useLenis } from "lenis/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useRef, useState, type ReactElement } from "react";
import type { Project } from "../model/projects";
import styles from "./project-dialog.module.css";

type ProjectDialogProps = {
  children: ReactElement;
  project: Project;
  slides?: { src: string; alt: string }[];
  initialSlide?: number;
};

export function ProjectDialog({ project, slides = [], initialSlide = 0, children }: ProjectDialogProps) {
  const images = [{ src: `/projects/${project.id}.webp`, alt: project.alt }, ...slides];
  const [index, setIndex] = useState(initialSlide);
  const trigger = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const lenis = useLenis();
  const gallery = images.length > 1;
  const { src, alt } = images[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + images.length) % images.length);
  }

  return (
    <Dialog.Root onOpenChange={(open) => {
      if (open) {
        setIndex(initialSlide);
        lenis?.reset();
      }
    }}>
      <Dialog.Trigger asChild ref={trigger}>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay data-lenis-prevent className={styles.overlay}>
          <Dialog.Content
            className={styles.dialog}
            data-portrait={project.preview === "portrait" || undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus({ preventScroll: true });
            }}
            onKeyDown={(event) => {
              if (!gallery || event.altKey || event.metaKey || event.ctrlKey) return;
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}
          >
            <div className={styles.bar}>
              <Dialog.Title>{project.title}</Dialog.Title>
              <Dialog.Close className="icon-control" aria-label="Закрыть проект">
                <X size={20} aria-hidden />
              </Dialog.Close>
            </div>
            <div
              className={styles.frame}
              onTouchStart={({ touches }) => {
                const point = touches[0];
                touch.current = touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
              }}
              onTouchEnd={({ changedTouches }) => {
                if (!gallery || !touch.current) return;
                const dx = changedTouches[0].clientX - touch.current.x;
                const dy = changedTouches[0].clientY - touch.current.y;
                if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx > 0 ? -1 : 1);
                touch.current = null;
              }}
            >
              <Image key={src} src={src} alt={alt} fill unoptimized loading="eager" />
            </div>
            <div className={styles.bar}>
              <Dialog.Description aria-live="polite">{alt}</Dialog.Description>
              {gallery && (
                <div className={styles.controls}>
                  <button className="icon-control" type="button" aria-label="Предыдущее изображение" onClick={() => step(-1)}>
                    <ArrowLeft size={19} aria-hidden />
                  </button>
                  <span>{index + 1} / {images.length}</span>
                  <button className="icon-control" type="button" aria-label="Следующее изображение" onClick={() => step(1)}>
                    <ArrowRight size={19} aria-hidden />
                  </button>
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
