import { CSSProperties, ResponsiveProp, CustomResponsiveProp } from "../types";
import { buildResponsiveVarsAndClasses } from "./buildResponsiveVarsAndClasses";
import { getClassNames } from "./getClassNames";
import { camelToKebabCase } from "./camelToKebabCase";

type PropClassesType<K extends keyof CSSProperties> = Record<
  string,
  CustomResponsiveProp | ResponsiveProp<K> | undefined
>;
type PropVarsType<K extends keyof CSSProperties> = Record<
  string,
  ResponsiveProp<K> | undefined
>;

export const buildClassName = <K extends keyof CSSProperties>(
  styles: Record<string, string>,
  propsClasses?: PropClassesType<K>,
  propsVars?: PropVarsType<K>,
) => {
  const vars: Record<string, string | number> = {};

  const classes: string[] = propsClasses
    ? getClassNames(styles, propsClasses)
    : [];

  if (propsVars) {
    Object.keys(propsVars).forEach((key) => {
      const result = buildResponsiveVarsAndClasses(
        styles,
        camelToKebabCase(key),
        propsVars[key],
      );
      classes.push(...result.classes);
      Object.assign(vars, result.vars);
    });
  }

  const finalClasses = classes.filter(Boolean);

  return { classes: finalClasses.join(" "), vars };
};

export const bind =
  (styles: Record<string, string>) =>
  <K extends keyof CSSProperties>(
    propsClasses?: PropClassesType<K>,
    propsVars?: PropVarsType<K>,
  ) =>
    buildClassName(styles, propsClasses, propsVars);

export const cx = (...args: (string | undefined | null)[]) =>
  args.filter(Boolean).join(" ");
