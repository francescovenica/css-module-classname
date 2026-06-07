import { buildClassName, bind, cx, bindedCx } from "./utils/buildClassName";

const styles = {
  margin: "_margin",
  "margin-top-xs": "_margin-top-xs",
  "flex-wrap": "_flex-wrap",
  "visibility-hidden": "_visibility-hidden",
  "display-block-xs": "_display-block-xs",
  "display-block-md": "_display-block-md",
  "padding-xs": "_padding-xs",
  "padding-sm": "_padding-sm",
  "full-width-xs": "_full_width_xs",
  "full-width-md": "_full_width_md",
  "half-width": "_half_width",
};

describe("buildClassName", () => {
  it("returns the right classes and variables", () => {
    const result = buildClassName(
      styles,
      {
        flexWrap: "flex-wrap",
        visibility: "hidden",
        display: { xs: "block", md: "inline" },
        fullWidth: { xs: true, sm: false, md: true },
        halfWidth: true,
      },
      {
        margin: "1rem",
        marginTop: "1rem",
        padding: { xs: "1rem", sm: "2rem" },
      },
    );

    expect(result).toMatchInlineSnapshot(`
      {
        "classes": "_flex-wrap _visibility-hidden _display-block-xs _full_width_xs _full_width_md _half_width _margin _margin-top-xs _padding-xs _padding-sm",
        "vars": {
          "--margin": "1rem",
          "--margin-top-xs": "1rem",
          "--padding-sm": "2rem",
          "--padding-xs": "1rem",
        },
      }
    `);
  });
});

describe("cx", () => {
  it("return a string from an array of string", () => {
    const result = cx(
      "class-1",
      null,
      "class-2",
      undefined,
      "class-3",
      {
        foo: true,
      },
      ["array-1", "array-2"],
    );

    expect(result).toEqual("class-1 class-2 class-3 foo array-1 array-2");
  });
});

describe("bind", () => {
  describe("buildClassName", () => {
    it("returns the right classes and variables", () => {
      const binded = bind(styles);

      const result = binded.buildClassName(
        {
          flexWrap: "flex-wrap",
          visibility: "hidden",
          display: { xs: "block", md: "inline" },
          fullWidth: { xs: true, sm: false, md: true },
          halfWidth: true,
        },
        {
          margin: "1rem",
          marginTop: "1rem",
          padding: { xs: "1rem", sm: "2rem" },
        },
      );

      expect(result).toMatchInlineSnapshot(`
        {
          "classes": "_flex-wrap _visibility-hidden _display-block-xs _full_width_xs _full_width_md _half_width _margin _margin-top-xs _padding-xs _padding-sm",
          "vars": {
            "--margin": "1rem",
            "--margin-top-xs": "1rem",
            "--padding-sm": "2rem",
            "--padding-xs": "1rem",
          },
        }
      `);
    });
  });

  describe("bindedCx", () => {
    const style = {
      "class-1": "_class-1",
      "class-2": "_class-2",
      "class-3": "_class-3",
      foo: "_foo",
      "array-1": "_array-1",
      "array-2": "_array-2",
    };

    it("return a string from an array of string", () => {
      const binded = bind(style);
      const result = binded.cx(
        "class-0",
        "class-1",
        null,
        "class-2",
        undefined,
        "class-3",
        {
          foo: true,
        },
        ["array-1", "array-2"],
      );

      expect(result).toMatchInlineSnapshot(
        `"class-0 _class-1 _class-2 _class-3 _foo _array-1 _array-2"`,
      );
    });
  });
});
