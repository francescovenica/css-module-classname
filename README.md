# Getting started

## Install

To install the package run:

```
npm i @vfcoding/css-module-classname
```

## How to use

This utility build the class names based on responsive properties, let's say you want to use a component like this:

```
<Base display="flex" flexDirection={{ xs: "column", md: "row" }} margin={{ xs: "1rem", md: "2rem"}}> ... </Base>
```

this is simple to achieve using `styled-components` but it is a bit more complex using css module, this utility has been built to make this easier with css module as well.

Let's create our first component:

```
import { bind, ResponsiveProp, CustomResponsiveProp } from "@vfcoding/module-css-classes";
import styles from "./styles.module.scss";

interface BaseProps {
  children: React.ReactNode | React.ReactNode[];
  className?: string;
  display?: ResponsiveProp<"display">;
  flexDirection?: ResponsiveProp<"flex-direction">;
  fullWidth?: CustomResponsiveProp;
  margin?: ResponsiveProp<"margin">;
  style?: CSSProperties;
}

const { buildClassName, cx } = bind(styles);

export function Base(props: BaseProps) {
  const { children, className, style , display, flexDirection, fullWidth, margin } = props;

  const { classes, vars } = buildClassName(
    { display, flexDirection, fullWidth },
    { margin },
  );

  return (
    <div className={cx(styles.base, ...classes, className)} style={{ ...vars, ...style }}>
      {children}
    </div>
  );
}
```

How does the `buildClassName` works? It is very simple, the first argument are the static properties while the second argument are the dynamic variables.

When you pass a static variable like:

```
{ display: props.display }
```

where `props.display` can be `block | flex | etc...` you must create a class in the scss file with this format:

```
.{prop.key}-{prop.value} { .. }

.display-block { display: block; }
.display-flex { display: flex; }
```

the `buildClassName` uses this format `{prop-name}-{prop-value}` to find the class in the `styles` object, for example `styles[".display-{block|flex}"]`, a similar approach is required for a responsive props, with the only difference that the `buildClassName` will append the brakpoint as well in the key `{prop-name}-{prop-value}-{breakpoint}`, so the scss whould have this format:

```

&.full-width {
  width: 100%;
}

@each $size, $breakpoint in mixins.$breakpoints {
  @media (max-width: #{$breakpoint}) {
    &.full-width-#{$size} {
      width: 100%;
    }
  }

  @media (min-width: #{$breakpoint}) {
    .display-block-#{$size} {
      display: block;
    }

    .display-flex-#{$size} {
      display: flex;
    }
  }
}

```

### Limits

When you use a `ResponsiveProp` without using the responsive object the utility wil pickup the `whatever-xs` selector.

When you use a `CustomResponsiveProp` with `true/false` and you don't pass the object but only `true` you need to create the stlye for the prop without the breakpoint:

```
&.full-width {
  width: 100%;
}

@media (max-width: #{$breakpoint}) { <--- media query
  &.full-width-#{$size} {
    width: 100%;
  }
}
```

Also, given `true/false` is only adding a classname to the component you can't use the `min` media query, but you need to use the `max` mediaquery

The exact same approach works for the vairables as well, so if you pass this object to the third argument of `buildClassName`:

```
{ margin: props.margin }
```

you need a a css like this:

```
  @each $size, $breakpoint in mixins.$breakpoints {
    @media (min-width: #{$breakpoint}) {
      &.margin-#{$size} {
        margin: var(--margin-#{$size}, 0);
      }
    }
  }
```

the `buildClassName` will find the right class `.margin-{breakpoint}` and it will return the right variable `--margin-{breakpoint}: {props.margin}`, if `.margin-{breakpoint}` is not found it will try to find the `.margin` class.

You can then use these classes/vars returned by `buildClassName` in the component using the `cx` function:

```
className={cx(classes)}
style={vars}
```
