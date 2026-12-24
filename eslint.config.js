import frank from "@fshowalter/eslint-config";

export default frank({
  ignores: ["dist/", "content/", "public/", "types/"],
  tsconfigRootDir: import.meta.dirname,
});
