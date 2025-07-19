import { CSSProperties, CustomResponsiveProp, ResponsiveProp } from "../types";

export type PropClassesType<K extends keyof CSSProperties> = Record<
  string,
  CustomResponsiveProp | ResponsiveProp<K> | undefined
>;

export type PropVarsType<K extends keyof CSSProperties> = Record<
  string,
  ResponsiveProp<K> | undefined
>;

export type CxArgs = (
  | string
  | undefined
  | null
  | Record<string, string | boolean>
  | string[]
)[];
