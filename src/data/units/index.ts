import type { UnitContent } from "@/lib/types";
import { a2u1 } from "./a2-u1";

const CONTENT: Record<string, UnitContent> = {
  [a2u1.unitId]: a2u1,
};

export function getUnitContent(id: string): UnitContent | undefined {
  return CONTENT[id];
}

export function hasContent(id: string) {
  return id in CONTENT;
}
