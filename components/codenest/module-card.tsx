import { Pressable, View } from "react-native";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import LucideIcon from "@/lib/icons/LucideIcon";
import type { LearningModule, ModuleTone } from "@/data/codenest-modules";

const toneStyles: Record<
  ModuleTone,
  {
    iconWrap: string;
    icon: string;
    chip: string;
    arrow: string;
  }
> = {
  cyan: {
    iconWrap: "bg-cyan-100 dark:bg-cyan-400/15",
    icon: "text-cyan-600 dark:text-cyan-300",
    chip: "border-cyan-200 bg-cyan-50 dark:border-cyan-500/20 dark:bg-cyan-500/10",
    arrow: "text-cyan-600 dark:text-cyan-300",
  },
  amber: {
    iconWrap: "bg-amber-100 dark:bg-amber-400/15",
    icon: "text-amber-600 dark:text-amber-300",
    chip: "border-amber-200 bg-amber-50 dark:border-amber-500/20 dark:bg-amber-500/10",
    arrow: "text-amber-600 dark:text-amber-300",
  },
  emerald: {
    iconWrap: "bg-emerald-100 dark:bg-emerald-400/15",
    icon: "text-emerald-600 dark:text-emerald-300",
    chip: "border-emerald-200 bg-emerald-50 dark:border-emerald-500/20 dark:bg-emerald-500/10",
    arrow: "text-emerald-600 dark:text-emerald-300",
  },
  violet: {
    iconWrap: "bg-violet-100 dark:bg-violet-400/15",
    icon: "text-violet-600 dark:text-violet-300",
    chip: "border-violet-200 bg-violet-50 dark:border-violet-500/20 dark:bg-violet-500/10",
    arrow: "text-violet-600 dark:text-violet-300",
  },
  rose: {
    iconWrap: "bg-rose-100 dark:bg-rose-400/15",
    icon: "text-rose-600 dark:text-rose-300",
    chip: "border-rose-200 bg-rose-50 dark:border-rose-500/20 dark:bg-rose-500/10",
    arrow: "text-rose-600 dark:text-rose-300",
  },
};

export function ModuleCard({ module, onPress }: { module: LearningModule; onPress: () => void }) {
  const tone = toneStyles[module.tone];

  return (
    <Pressable
      onPress={onPress}
      className="overflow-hidden rounded-[28px] border border-border bg-card px-5 py-5 active:opacity-90"
    >
      <View className="flex-row items-start gap-4">
        <View
          className={cn(
            "h-14 w-14 items-center justify-center rounded-[20px] border border-black/5 dark:border-white/5",
            tone.iconWrap,
          )}
        >
          <LucideIcon name={module.icon} size={24} className={tone.icon} />
        </View>

        <View className="flex-1 gap-3">
          <View className="flex-row flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn("px-3 py-1", tone.chip)}>
              <Text className="text-caption text-foreground">{module.level}</Text>
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Text className="text-caption text-secondary-foreground">{module.duration}</Text>
            </Badge>
          </View>

          <View>
            <Text className="text-h3 leading-7 text-card-foreground">{module.title}</Text>
            <Text className="mt-2 text-body leading-6 text-muted-foreground">
              {module.description}
            </Text>
          </View>

          <View className="flex-row items-center justify-between gap-3 border-t border-border pt-4">
            <Text className="flex-1 text-caption uppercase tracking-[0.16em] text-muted-foreground">
              {module.subtitle}
            </Text>
            <View className="flex-row items-center gap-2">
              <Text className={cn("text-button", tone.arrow)}>Abrir</Text>
              <LucideIcon name="ArrowUpRight" size={18} className={tone.arrow} />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
