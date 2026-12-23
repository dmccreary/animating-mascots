/* Renders math with KaTeX. Single dollar signs are deliberately not
 * delimiters, so prices such as $4.73 stay as text. */
document$.subscribe(({ body }) => {
  renderMathInElement(body, {
    delimiters: [
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true }
    ],
    throwOnError: false
  });
});
