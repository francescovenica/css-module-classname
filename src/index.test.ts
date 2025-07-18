import { buildClassName, bind, cx } from "./utils/buildClassName";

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

    expect(result).toEqual({
      classes:
        "_flex-wrap _visibility-hidden _display-block-xs _full_width_xs _full_width_md _half_width _margin _margin-top-xs _padding-xs _padding-sm",
      vars: {
        "--margin": "1rem",
        "--margin-top-xs": "1rem",
        "--padding-sm": "2rem",
        "--padding-xs": "1rem",
      },
    });
  });
});

describe("bind", () => {
  it("returns the right classes and variables", () => {
    const _buildClassName = bind(styles);

    const result = _buildClassName(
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

    expect(result).toEqual({
      classes:
        "_flex-wrap _visibility-hidden _display-block-xs _full_width_xs _full_width_md _half_width _margin _margin-top-xs _padding-xs _padding-sm",
      vars: {
        "--margin": "1rem",
        "--margin-top-xs": "1rem",
        "--padding-sm": "2rem",
        "--padding-xs": "1rem",
      },
    });
  });
});

describe("cx", () => {
  it("return a string from an array of string", () => {
    expect(cx("class-1", null, "class-2", undefined, "class-3")).toEqual(
      "class-1 class-2 class-3",
    );
  });
});
