"use client";

import Image, { type ImageProps } from "next/image";
import { Content } from "@radix-ui/react-dialog";
import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { playClickSound } from "./click-sound";
import styles from "./photo-zoom.module.css";

type PhotoZoomProps = ImageProps & {
  triggerClassName?: string;
  triggerLabel?: string;
  triggerTabIndex?: number;
};

export default function PhotoZoom({
  src, alt, width, height, triggerClassName, triggerLabel, triggerTabIndex, ...thumbnailProps
}: PhotoZoomProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={cn(styles.trigger, triggerClassName)} tabIndex={triggerTabIndex}
          data-cursor-neutral aria-label={triggerLabel ?? `Enlarge: ${alt}`} onClick={() => playClickSound()}>
          <Image {...thumbnailProps} src={src} alt={alt} width={width} height={height} />
        </button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay className={styles.scrim} />
        <Content className={styles.dialog} aria-describedby={undefined}>
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <DialogClose asChild>
            <button type="button" className={styles.close} data-cursor-neutral
              aria-label="Close enlarged photo" onClick={() => playClickSound()}>
              <Image src={src} alt={alt} width={width ?? 800} height={height ?? 600}
                sizes="(max-width: 650px) calc(100vw - 36px), 620px" />
            </button>
          </DialogClose>
        </Content>
      </DialogPortal>
    </Dialog>
  );
}
