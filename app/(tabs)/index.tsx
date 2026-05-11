import { router } from "expo-router";
import { FlatList, View } from "react-native";
import { HomeHero } from "@/components/codenest/home-hero";
import { ModuleCard } from "@/components/codenest/module-card";
import { Screen } from "@/components/layout/screen";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { learningModules, learningStats } from "@/data/codenest-modules";

export default function HomeTabScreen() {
  return (
    <Screen className="bg-background">
      <FlatList
        data={learningModules}
        keyExtractor={(item) => item.slug}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View className="gap-6 pb-6">
            <HomeHero
              currentStreak={learningStats.currentStreak}
              completedModules={learningStats.completedModules}
              totalModules={learningStats.totalModules}
              nextFocus={learningStats.nextFocus}
            />

            <View className="gap-3">
              <Badge variant="outline" className="self-start px-3 py-1">
                <Text className="text-caption uppercase tracking-[0.24em] text-muted-foreground">
                  Fundamentos
                </Text>
              </Badge>
              <Text className="text-h2 text-foreground">Tu ruta de aprendizaje</Text>
              <Text className="text-body leading-6 text-muted-foreground">
                Empieza por los conceptos esenciales y avanza hacia estructuras que te ayudarán a
                entender cómo se construyen apps reales.
              </Text>
            </View>
          </View>
        }
        contentContainerClassName="gap-4 pb-8"
        renderItem={({ item }) => (
          <ModuleCard
            module={item}
            onPress={() =>
              router.push({
                pathname: "/module/[slug]",
                params: { slug: item.slug },
              })
            }
          />
        )}
      />
    </Screen>
  );
}
