import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";
import { ColorManagement } from "three";
import { useColorMode, usePrefersReducedMotion } from "@/hooks/use-document-theme";

// Sans ça, Three.js convertit les couleurs en espace linéaire et le shader ne les reconvertit pas :
// elles s'affichent plus sombres et plus saturées que celles définies ci-dessous.
ColorManagement.enabled = false;

// Palette Cobalt : les 3 couleurs du dégradé pour chaque thème (l'accent --primary est dans index.css).
const gradientColors = {
  light: ["#a8c4ff", "#cde8ff", "#f4f7ff"],
  dark: ["#1d4ed8", "#0a2a5e", "#050d1f"],
};

// Fond animé plein écran (WebGL). Chargé à part via React.lazy dans Home, car Three.js est lourd.
export default function GradientBackground() {
  const mode = useColorMode();
  const reducedMotion = usePrefersReducedMotion();
  const [color1, color2, color3] = gradientColors[mode];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <ShaderGradientCanvas pointerEvents="none" pixelDensity={1} fov={45} lazyLoad={false} style={{ position: "absolute", inset: 0 }}>
        <ShaderGradient
          type="waterPlane"
          animate={reducedMotion ? "off" : "on"}
          uSpeed={0.2}
          uStrength={3}
          uDensity={1.8}
          uFrequency={5.5}
          uAmplitude={0}
          positionX={0}
          positionY={-2.1}
          positionZ={0}
          rotationX={0}
          rotationY={0}
          rotationZ={225}
          cAzimuthAngle={180}
          cPolarAngle={95}
          cDistance={2.4}
          cameraZoom={1}
          color1={color1}
          color2={color2}
          color3={color3}
          lightType="3d"
          brightness={mode === "dark" ? 0.9 : 1.2}
          reflection={0.1}
          grain="off"
        />
      </ShaderGradientCanvas>
    </div>
  );
}
