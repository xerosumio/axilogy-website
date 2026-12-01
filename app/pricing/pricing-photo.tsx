"use client";

import PhotoZoom from "../components/photo-zoom";
import theme from "../components/site-theme.module.css";

const photo = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EHX4K1ObhhAmGIK8sVpK3QVfpGq69z.png";
const photoLabel = "CUBYAI Mini PC and packaging";

export default function PricingPhoto({ active }: { active: boolean }) {
  return (
    <PhotoZoom src={photo} alt={photoLabel} width={500} height={500}
      sizes="(max-width: 360px) 75vw, 300px" priority
      triggerClassName={theme.pricingMedia}
      triggerLabel="Enlarge product photo"
      triggerTabIndex={active ? undefined : -1} />
  );
}
