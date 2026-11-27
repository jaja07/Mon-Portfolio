// Logos officiels fournis par Iconify (voir unplugin-icons dans vite.config.js).
// devicon est en couleur ; simple-icons est monochrome, d'où la couleur de marque passée à part.
import AzureIcon from "~icons/devicon/azure";
import DockerIcon from "~icons/devicon/docker";
import FastApiIcon from "~icons/devicon/fastapi";
import KubernetesIcon from "~icons/devicon/kubernetes";
import OpenCvIcon from "~icons/devicon/opencv";
import PandasIcon from "~icons/devicon/pandas";
import PythonIcon from "~icons/devicon/python";
import PyTorchIcon from "~icons/devicon/pytorch";
import ScikitLearnIcon from "~icons/devicon/scikitlearn";
import LangGraphIcon from "~icons/simple-icons/langgraph";
import McpIcon from "~icons/simple-icons/modelcontextprotocol";
import OnnxIcon from "~icons/simple-icons/onnx";
import YoloIcon from "~icons/simple-icons/yolo";
import { useLanguage } from "@/i18n/language-context";
import { Reveal } from "./Reveal";

// Rangées de 5 : data/ML, puis vision/agents/API, puis déploiement.
const skills = [
  { name: "Python", Icon: PythonIcon },
  { name: "pandas", Icon: PandasIcon },
  { name: "scikit-learn", Icon: ScikitLearnIcon },
  { name: "PyTorch", Icon: PyTorchIcon },
  { name: "OpenCV", Icon: OpenCvIcon },
  { name: "YOLO", Icon: YoloIcon, color: "#111F68" },
  { name: "LangGraph", Icon: LangGraphIcon, color: "#1C3C3C" },
  { name: "MCP", Icon: McpIcon, color: "#000000" },
  { name: "ONNX", Icon: OnnxIcon, color: "#005CED" },
  { name: "FastAPI", Icon: FastApiIcon },
  { name: "Docker", Icon: DockerIcon },
  { name: "Kubernetes", Icon: KubernetesIcon },
  { name: "Azure", Icon: AzureIcon },
];

// Matrice de 5 colonnes : la largeur max de la liste vaut exactement 5 cercles + 4 espacements,
// donc les 13 icônes forment 3 rangées (5, 5, 3) et la dernière se centre sous les colonnes 2 à 4.
const gridClasses =
  "[--cols:5] [--gap:0.625rem] [--size:3.5rem] sm:[--gap:1rem] sm:[--size:5rem] lg:[--gap:2rem] lg:[--size:6.5rem] " +
  "max-w-[calc(var(--cols)*var(--size)_+_(var(--cols)_-_1)*var(--gap))]";

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-16 text-left sm:px-6 lg:px-8">
      <Reveal as="h2" id="skills-title" className="text-3xl font-bold tracking-tight md:text-4xl">{t.skills.title}</Reveal>
      <ul className={`mx-auto mt-10 flex flex-wrap justify-center gap-x-(--gap) gap-y-5 lg:gap-y-8 ${gridClasses}`}>
        {skills.map((skill, index) => (
          <Reveal as="li" key={skill.name} variant="pop" delay={index * 60} className="group relative size-(--size)">
            <span className="grid size-full place-items-center rounded-full border-2 border-primary/50 bg-white shadow-sm transition group-hover:border-primary group-hover:shadow-md motion-safe:group-hover:-translate-y-1">
              <skill.Icon aria-hidden="true" className="size-[58%]" style={skill.color ? { color: skill.color } : undefined} />
            </span>
            <span className="pointer-events-none absolute top-full left-1/2 z-10 mt-1.5 -translate-x-1/2 rounded-md bg-foreground px-2 py-0.5 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity group-hover:opacity-100">
              {skill.name}
            </span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
