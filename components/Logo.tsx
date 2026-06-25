import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

const LOGO_SRC = "/logo-pet-service.jpeg";
const LOGO_WIDTH = 1254;
const LOGO_HEIGHT = 1254;

/**
 * Renders the brand's actual logo file. The image ships with a white
 * background, so anywhere it sits on a dark surface should wrap it in a
 * light card (see Footer.tsx) instead of trying to recolor the asset.
 */
export default function Logo({ className = "h-12 w-auto", priority = false }: LogoProps) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Pet Service"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      className={`${className} object-contain`}
    />
  );
}
