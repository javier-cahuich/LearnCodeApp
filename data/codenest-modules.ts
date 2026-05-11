import type { IconName } from "@/lib/icons/LucideIcon";

export type ModuleTone = "cyan" | "amber" | "emerald" | "violet" | "rose";
export type ModuleLevel = "Inicial" | "Intermedio";

export interface LearningModule {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  level: ModuleLevel;
  icon: IconName;
  tone: ModuleTone;
  keyPoints: string[];
  exampleLabel: string;
  exampleCode: string;
  content: string[];
  takeaways: string[];
  nextSlug?: string;
}

export const learningModules: LearningModule[] = [
  {
    slug: "variables-y-tipos",
    title: "Variables y Tipos de Datos",
    subtitle: "El punto de partida para guardar y entender información",
    description:
      "Aprende a declarar variables, distinguir texto de números y reconocer cómo representa datos un programa.",
    duration: "12 min",
    level: "Inicial",
    icon: "Database",
    tone: "cyan",
    keyPoints: ["Qué es una variable", "Tipos básicos", "Cuándo usar texto, números y booleanos"],
    exampleLabel: "Ejemplo básico",
    exampleCode: `const nombre = "Ana";\nconst edad = 19;\nconst estudiaProgramacion = true;\n\nconsole.log(nombre, edad, estudiaProgramacion);`,
    content: [
      "Una variable es un nombre que apunta a un valor. Sirve para guardar información y reutilizarla más adelante en el programa.",
      "Los tipos de datos más comunes al empezar son texto, números y booleanos. Entenderlos evita errores desde el principio.",
      "Cuando nombras bien tus variables, tu código se vuelve mucho más legible y fácil de mantener.",
    ],
    takeaways: [
      "Usa nombres claros y específicos.",
      "Elige el tipo de dato según lo que necesitas representar.",
      "Una variable puede cambiar, pero su propósito debe seguir siendo claro.",
    ],
    nextSlug: "condicionales",
  },
  {
    slug: "condicionales",
    title: "Condicionales",
    subtitle: "Cómo tomar decisiones dentro de un programa",
    description:
      "Descubre cómo usar condiciones para que tu código responda de forma diferente según una regla.",
    duration: "10 min",
    level: "Inicial",
    icon: "GitBranch",
    tone: "amber",
    keyPoints: ["if y else", "Comparaciones", "Decisiones según estados"],
    exampleLabel: "Evaluar una condición",
    exampleCode: `const puntaje = 82;\n\nif (puntaje >= 70) {\n  console.log("Aprobado");\n} else {\n  console.log("Sigue practicando");\n}`,
    content: [
      "Las condicionales permiten tomar decisiones. Son esenciales para crear experiencias interactivas y validar datos.",
      "Una comparación devuelve verdadero o falso. A partir de ese resultado decides qué bloque de código ejecutar.",
      "Empieza con reglas simples y luego combina condiciones cuando el flujo de la app lo requiera.",
    ],
    takeaways: [
      "Toda condición compara valores.",
      "if ejecuta una ruta y else ofrece una alternativa.",
      "Las decisiones claras simplifican la lógica.",
    ],
    nextSlug: "bucles",
  },
  {
    slug: "bucles",
    title: "Bucles",
    subtitle: "Repite tareas sin escribir el mismo código muchas veces",
    description:
      "Entiende cómo automatizar repeticiones con estructuras que recorren acciones o colecciones.",
    duration: "14 min",
    level: "Inicial",
    icon: "Repeat2",
    tone: "emerald",
    keyPoints: ["for", "while", "Repetición controlada"],
    exampleLabel: "Repetir una acción",
    exampleCode: `for (let paso = 1; paso <= 3; paso += 1) {\n  console.log(\`Paso \${paso}\`);\n}`,
    content: [
      "Los bucles ayudan a ejecutar una misma acción varias veces. Son útiles para listas, cálculos y procesos repetitivos.",
      "Un buen bucle necesita una condición de salida clara. Sin ella, puedes terminar con repeticiones infinitas.",
      "Antes de usar un bucle, piensa qué cambia en cada vuelta y cuándo debe detenerse.",
    ],
    takeaways: [
      "Repetir no significa copiar y pegar.",
      "Cada iteración debe tener un objetivo claro.",
      "Controlar el fin del bucle es tan importante como iniciarlo.",
    ],
    nextSlug: "funciones",
  },
  {
    slug: "funciones",
    title: "Funciones",
    subtitle: "Agrupa lógica reutilizable en bloques con intención",
    description:
      "Aprende a encapsular tareas para reutilizar código y organizar mejor tus programas.",
    duration: "15 min",
    level: "Inicial",
    icon: "Braces",
    tone: "violet",
    keyPoints: ["Declaración", "Parámetros", "Retorno"],
    exampleLabel: "Crear una función",
    exampleCode: `function saludar(nombre) {\n  return \`Hola, \${nombre}\`;\n}\n\nconsole.log(saludar("Sofía"));`,
    content: [
      "Una función agrupa instrucciones bajo un nombre. Eso te permite reutilizar lógica sin repetirla.",
      "Los parámetros hacen que una función sea flexible, porque recibe datos de entrada para trabajar.",
      "El retorno es el resultado que produce la función después de procesar esa entrada.",
    ],
    takeaways: [
      "Una función debe hacer una cosa bien.",
      "Los parámetros describen qué necesita la función.",
      "Retornar un valor permite componer lógica más compleja.",
    ],
    nextSlug: "arreglos-y-objetos",
  },
  {
    slug: "arreglos-y-objetos",
    title: "Arreglos y Objetos",
    subtitle: "Organiza información simple y estructurada",
    description:
      "Conoce dos estructuras fundamentales para manejar grupos de datos y registros con propiedades.",
    duration: "16 min",
    level: "Intermedio",
    icon: "Blocks",
    tone: "rose",
    keyPoints: ["Listas", "Propiedades", "Acceso a datos"],
    exampleLabel: "Datos agrupados",
    exampleCode: `const estudiante = {\n  nombre: "Luis",\n  progreso: 4,\n};\n\nconst modulos = ["Variables", "Condicionales", "Bucles"];\n\nconsole.log(estudiante.nombre, modulos[0]);`,
    content: [
      "Un arreglo guarda varios valores en orden. Es ideal para listas como módulos, tareas o resultados.",
      "Un objeto reúne propiedades relacionadas bajo una misma entidad. Es perfecto para representar usuarios, cursos o perfiles.",
      "Combinar arreglos y objetos permite modelar estructuras de datos muy cercanas a lo que verá una app real.",
    ],
    takeaways: [
      "Usa arreglos para colecciones.",
      "Usa objetos para agrupar atributos de una misma entidad.",
      "Ambas estructuras suelen trabajar juntas.",
    ],
  },
];

export const learningStats = {
  currentStreak: "4 días",
  completedModules: 2,
  totalModules: learningModules.length,
  nextFocus: "Condicionales",
};

export function getModuleBySlug(slug: string) {
  return learningModules.find((module) => module.slug === slug);
}

export function getNextModule(slug: string) {
  const currentModule = getModuleBySlug(slug);
  if (!currentModule?.nextSlug) {
    return undefined;
  }

  return getModuleBySlug(currentModule.nextSlug);
}
