import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { CodeBlock } from "@/components/codenest/code-block";
import { SectionCard } from "@/components/codenest/section-card";
import { Screen } from "@/components/layout/screen";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { getModuleBySlug, getNextModule } from "@/data/codenest-modules";
import LucideIcon from "@/lib/icons/LucideIcon";

export default function ModuleDetailScreen() {
  const params = useLocalSearchParams<{ slug?: string }>();
  const module = params.slug ? getModuleBySlug(params.slug) : undefined;
  const nextModule = params.slug ? getNextModule(params.slug) : undefined;
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});

  const moduleList = module ? [module] : [];
  const totalModules = moduleList.length;
  const completedCount = moduleList.filter((item) => completedModules[item.slug]).length;
  const isCompleted = !!(module && completedModules[module.slug]);
  const progressLabel = `${completedCount} / ${totalModules}`;

  const handleMarkCompleted = () => {
    if (!module || completedModules[module.slug]) {
      return;
    }

    setCompletedModules((current) => ({
      ...current,
      [module.slug]: true,
    }));
  };

  if (!module) {
    return (
      <Screen scroll contentClassName="justify-center gap-6">
        <SectionCard eyebrow="Contenido no disponible" title="No encontramos este módulo">
          <Text className="text-body leading-6 text-muted-foreground">
            Puede que el enlace ya no exista en esta demo o que el módulo todavía no esté cargado.
          </Text>
          <Button onPress={() => router.replace("/(tabs)")}>
            <Text className="text-button text-primary-foreground">Volver al inicio</Text>
          </Button>
        </SectionCard>
      </Screen>
    );
  }

  return (
    <Screen scroll contentClassName="gap-5">
      <SectionCard eyebrow="Avance" title="Tu progreso">
        <View className="gap-4">
          <View className="flex-row items-end justify-between">
            <View>
              <Text className="text-4xl font-semibold tracking-tight text-foreground">
                {progressLabel}
              </Text>
              <Text className="mt-1 text-body leading-6 text-muted-foreground">
                Módulos completados de este recorrido.
              </Text>
            </View>

            {isCompleted ? (
              <Badge variant="secondary" className="px-3 py-1">
                <Text className="text-caption text-secondary-foreground">Completado</Text>
              </Badge>
            ) : null}
          </View>

          <View className="h-2 overflow-hidden rounded-full bg-secondary">
            <View
              className="h-full rounded-full bg-primary"
              style={{
                width: totalModules === 0 ? "0%" : `${(completedCount / totalModules) * 100}%`,
              }}
            />
          </View>
        </View>
      </SectionCard>

      <View className="rounded-[32px] border border-border bg-card px-5 py-6">
        <View className="flex-row flex-wrap items-center gap-2">
          <Badge variant="outline" className="px-3 py-1">
            <Text className="text-caption uppercase tracking-[0.18em] text-muted-foreground">
              {module.level}
            </Text>
          </Badge>
          <Badge variant="secondary" className="px-3 py-1">
            <Text className="text-caption text-secondary-foreground">{module.duration}</Text>
          </Badge>
        </View>

        <Text className="mt-4 text-h1 leading-10 text-foreground">{module.title}</Text>
        <Text className="mt-3 text-body leading-7 text-muted-foreground">{module.subtitle}</Text>

        <View className="mt-5 flex-row items-start gap-3 rounded-[24px] bg-secondary px-4 py-4">
          <View className="mt-0.5 h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
            <LucideIcon name={module.icon} size={20} className="text-primary" />
          </View>
          <Text className="flex-1 text-body leading-6 text-secondary-foreground">
            {module.description}
          </Text>
        </View>

        {isCompleted ? (
          <Badge variant="secondary" className="mt-4 self-start px-3 py-1">
            <Text className="text-caption text-secondary-foreground">Completado</Text>
          </Badge>
        ) : null}
      </View>

      <SectionCard eyebrow="Explicación" title="Qué vas a entender en este tema">
        {module.content.map((paragraph) => (
          <Text key={paragraph} className="text-body leading-7 text-card-foreground">
            {paragraph}
          </Text>
        ))}
      </SectionCard>

      <SectionCard eyebrow="Puntos clave" title="Ideas para recordar">
        {module.keyPoints.map((point) => (
          <View key={point} className="flex-row gap-3">
            <View className="mt-2 h-2.5 w-2.5 rounded-full bg-primary" />
            <Text className="flex-1 text-body leading-6 text-card-foreground">{point}</Text>
          </View>
        ))}
      </SectionCard>

      <CodeBlock label={module.exampleLabel} code={module.exampleCode} />

      <SectionCard eyebrow="Resumen" title="Llévate esto contigo">
        {module.takeaways.map((takeaway) => (
          <View
            key={takeaway}
            className="flex-row items-start gap-3 rounded-2xl bg-secondary px-4 py-4"
          >
            <LucideIcon name="CheckCheck" size={18} className="mt-0.5 text-primary" />
            <Text className="flex-1 text-body leading-6 text-secondary-foreground">{takeaway}</Text>
          </View>
        ))}
      </SectionCard>

      <SectionCard eyebrow="Siguiente paso" title="Continúa tu ruta">
        <Text className="text-body leading-6 text-muted-foreground">
          Esta demo muestra la navegación y el contenido visual. El guardado de progreso y la lógica
          real se conectarán en una segunda fase.
        </Text>

        <View className="mt-2 gap-3">
          <Button disabled={isCompleted} onPress={handleMarkCompleted}>
            <Text className="text-button text-primary-foreground">
              {isCompleted ? "Módulo completado" : "Marcar como completado"}
            </Text>
          </Button>

          {nextModule ? (
            <Button
              variant="outline"
              onPress={() =>
                router.push({
                  pathname: "/module/[slug]",
                  params: { slug: nextModule.slug },
                })
              }
            >
              <Text className="text-button text-foreground">
                Siguiente módulo: {nextModule.title}
              </Text>
            </Button>
          ) : (
            <Button variant="outline" onPress={() => router.replace("/(tabs)")}>
              <Text className="text-button text-foreground">Volver a la biblioteca</Text>
            </Button>
          )}
        </View>
      </SectionCard>
    </Screen>
  );
}
