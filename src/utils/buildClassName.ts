import { CSSProperties } from "../types";
import { buildResponsiveVarsAndClasses } from "./buildResponsiveVarsAndClasses";
import { getClassNames } from "./getClassNames";
import { camelToKebabCase } from "./camelToKebabCase";
import { CxArgs, PropClassesType, PropVarsType } from "./types";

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

export const cx = (...args: CxArgs) => {
  const classes = [];
  for (let i = 0; i < args.length; i++) {
    const item = args[i];

    if (!item) continue;

    if (typeof item === "string") {
      classes.push(item);
    } else if (Array.isArray(item)) {
      classes.push(item.join(" "));
    } else if (typeof item === "object") {
      const keys = Object.keys(item);

      for (let k = 0; k < keys.length; k++) {
        const key = keys[k];
        console.log(key, item[key]);

        if (item[key] === true) {
          classes.push(key);
        }
      }
    }
  }

  return classes.filter(Boolean).join(" ");
};

export const bindedCx =
  (styles: Record<string, string | boolean>) =>
  (...args: CxArgs) => {
    const classes = [];

    for (let i = 0; i < args.length; i++) {
      const item = args[i];

      if (!item) continue;

      if (typeof item === "string") {
        if (styles[item]) {
          classes.push(styles[item]);
        } else {
          classes.push(item);
        }
      } else if (Array.isArray(item)) {
        classes.push(item.map((key) => styles[key]).join(" "));
      } else if (typeof item === "object") {
        const keys = Object.keys(item);

        for (let k = 0; k < keys.length; k++) {
          const key = keys[k];
          console.log(key, item[key]);

          if (item[key] === true) {
            classes.push(styles[key]);
          }
        }
      }
    }

    return classes.filter(Boolean).join(" ");
  };

export const bind = (styles: Record<string, string>) => {
  return {
    buildClassName: <K extends keyof CSSProperties>(
      propsClasses?: PropClassesType<K>,
      propsVars?: PropVarsType<K>,
    ) => buildClassName(styles, propsClasses, propsVars),
    cx: bindedCx(styles),
  };
};
