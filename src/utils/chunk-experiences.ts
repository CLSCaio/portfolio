import type { ExperienceItem } from "@/types/locale";

export type ExperienceChunk =
  | { type: "single"; item: ExperienceItem }
  | { type: "group"; groupId: string; items: ExperienceItem[] };

export function chunkExperiences(items: ExperienceItem[]): ExperienceChunk[] {
  const chunks: ExperienceChunk[] = [];

  for (const item of items) {
    if (item.groupId) {
      const lastChunk = chunks[chunks.length - 1];

      if (
        lastChunk?.type === "group" &&
        lastChunk.groupId === item.groupId
      ) {
        lastChunk.items.push(item);
        continue;
      }

      chunks.push({
        type: "group",
        groupId: item.groupId,
        items: [item],
      });
      continue;
    }

    chunks.push({ type: "single", item });
  }

  return chunks;
}
