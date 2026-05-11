import { router, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Screen } from "@/components/layout/screen";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { getFlashcardTopic } from "@/data/flashcard-decks";
import LucideIcon from "@/lib/icons/LucideIcon";

export default function FlashcardCompletionScreen() {
  const params = useLocalSearchParams<{ topic?: string }>();
  const topic = params.topic ? getFlashcardTopic(params.topic) : undefined;

  return (
    <Screen scroll contentClassName="flex-1 justify-center gap-5">
      <View className="items-center rounded-[32px] border border-border bg-card px-5 py-8">
        <View className="h-16 w-16 items-center justify-center rounded-[24px] bg-primary/10">
          <LucideIcon name="PartyPopper" size={28} className="text-primary" />
        </View>
        <Text className="mt-5 text-h1 text-center text-foreground">¡Felicidades!</Text>
        <Text className="mt-3 text-body text-center leading-7 text-muted-foreground">
          Terminaste la sesión de tarjetas{topic ? ` de ${topic.title}` : ""}. Puedes volver a los
          temas y continuar con otro repaso.
        </Text>
        <Button
          className="mt-6 h-12 w-full rounded-2xl"
          onPress={() => router.replace("/practice/topics")}
        >
          <Text className="text-button text-primary-foreground">Continuar</Text>
        </Button>
      </View>
    </Screen>
  );
}
