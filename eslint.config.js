import frank from "@fshowalter/eslint-config-typed";

export default frank({
  ignores: ["dist/", "content/", "public/", "types/"],
  tsconfigRootDir: import.meta.dirname,
});
