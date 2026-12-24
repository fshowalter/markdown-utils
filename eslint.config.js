import eslintConfigTyped from "@fshowalter/eslint-config-typed";

export default eslintConfigTyped({
  ignores: ["dist/", "content/", "public/", "types/"],
  tsconfigRootDir: import.meta.dirname,
});
