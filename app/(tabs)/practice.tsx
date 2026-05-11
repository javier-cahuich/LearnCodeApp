import { router } from "expo-router";
import * as React from "react";
import { Pressable, View } from "react-native";
import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import LucideIcon from "@/lib/icons/LucideIcon";

const practiceModes = [
  {
    id: "flash",
    title: "Flash drills",
    description: "Rondas cortas para reforzar sintaxis y conceptos clave.",
    icon: "Zap",
  },
  {
    id: "logic",
    title: "Logic puzzles",
    description: "Mini retos guiados para pensar antes de escribir código.",
    icon: "BrainCircuit",
  },
  {
    id: "review",
    title: "Quick review",
    description: "Repaso rápido de lo que viste hoy para fijar ideas.",
    icon: "RotateCcw",
  },
] as const;

export default function PracticeTabScreen() {
  const [selectedMode, setSelectedMode] =
    React.useState<(typeof practiceModes)[number]["id"]>("flash");

  return (
    <Screen scroll contentClassName="gap-5">
      <View className="rounded-[32px] border border-border bg-card px-5 py-6">
        <Badge variant="outline" className="self-start px-3 py-1">
          <Text className="text-caption uppercase tracking-[0.2em] text-muted-foreground">
            Practice
          </Text>
        </Badge>
        <Text className="mt-4 text-h1 leading-10 text-foreground">Practica sin salir de ritmo</Text>
        <Text className="mt-3 text-body leading-7 text-muted-foreground">
          Esta sección prepara el espacio para ejercicios interactivos. Por ahora puedes explorar
          los modos y la estructura visual que usará la práctica guiada.
        </Text>
      </View>

      <View className="gap-3">
        {practiceModes.map((mode) => {
          const isSelected = selectedMode === mode.id;

          return (
            <Pressable
              key={mode.id}
              onPress={() => setSelectedMode(mode.id)}
              className={`rounded-[28px] border px-5 py-5 ${
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card active:opacity-90"
              }`}
            >
              <View className="flex-row items-start gap-4">
                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                  <LucideIcon name={mode.icon} size={22} className="text-primary" />
                </View>
                <View className="flex-1">
                  <Text className="text-h3 text-card-foreground">{mode.title}</Text>
                  <Text className="mt-2 text-body leading-6 text-muted-foreground">
                    {mode.description}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View className="rounded-[28px] border border-border bg-secondary px-5 py-5">
        <Text className="text-h3 text-secondary-foreground">Modo seleccionado</Text>
        <Text className="mt-3 text-body leading-6 text-secondary-foreground">
          {practiceModes.find((mode) => mode.id === selectedMode)?.title}
        </Text>
        <Text className="mt-2 text-body leading-6 text-muted-foreground">
          La lógica real de ejercicios se conectará después. Esta selección ya conserva su estado
          cuando cambias de pestaña.
        </Text>
      </View>

      <View className="rounded-[28px] border border-primary/20 bg-card px-5 py-5">
        <Text className="text-h3 text-card-foreground">Nuevo formato de práctica</Text>
        <Text className="mt-2 text-body leading-6 text-muted-foreground">
          Explora temas rápidos para repasar fundamentos con una experiencia basada en tarjetas.
        </Text>
        <Button className="mt-5 h-12 rounded-2xl" onPress={() => router.push("/practice/topics")}>
          <LucideIcon name="PanelsTopLeft" size={18} className="mr-2 text-primary-foreground" />
          <Text className="text-button text-primary-foreground">Tarjetas Didácticas</Text>
        </Button>
      </View>

      <View className="rounded-[28px] border border-primary/20 bg-card px-5 py-5">
        <Text className="text-h3 text-card-foreground">Cuestionarios rápidos</Text>
        <Text className="mt-2 text-body leading-6 text-muted-foreground">
          Prepara el flujo para resolver preguntas por tema con una navegación simple y directa.
        </Text>
        <Button
          className="mt-5 h-12 rounded-2xl"
          onPress={() => router.push("/practice/quiz-topics")}
        >
          <LucideIcon name="FileQuestionMark" size={18} className="mr-2 text-primary-foreground" />
          <Text className="text-button text-primary-foreground">Cuestionarios</Text>
        </Button>
      </View>
    </Screen>
  );
}
