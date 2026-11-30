import type { UnitContent } from "@/lib/types";
import { a1u0 } from "./a1-u0";
import { a1u1 } from "./a1-u1";
import { a1u2 } from "./a1-u2";
import { a1u3 } from "./a1-u3";
import { a1u4 } from "./a1-u4";
import { a1u5 } from "./a1-u5";
import { a1u6 } from "./a1-u6";
import { a1u7 } from "./a1-u7";
import { a1u8 } from "./a1-u8";
import { a1u9 } from "./a1-u9";
import { a1u10 } from "./a1-u10";
import { a2u1 } from "./a2-u1";
import { a2u2 } from "./a2-u2";
import { a2u3 } from "./a2-u3";
import { a2u4 } from "./a2-u4";
import { a2u5 } from "./a2-u5";
import { a2u6 } from "./a2-u6";
import { a2u7 } from "./a2-u7";
import { a2u8 } from "./a2-u8";
import { a2u9 } from "./a2-u9";
import { a2u10 } from "./a2-u10";

const ALL: UnitContent[] = [a1u0, a1u1, a1u2, a1u3, a1u4, a1u5, a1u6, a1u7, a1u8, a1u9, a1u10, a2u1, a2u2, a2u3, a2u4, a2u5, a2u6, a2u7, a2u8, a2u9, a2u10];
const CONTENT: Record<string, UnitContent> = Object.fromEntries(ALL.map((c) => [c.unitId, c]));

export function getUnitContent(id: string): UnitContent | undefined {
  return CONTENT[id];
}

export function hasContent(id: string) {
  return id in CONTENT;
}
