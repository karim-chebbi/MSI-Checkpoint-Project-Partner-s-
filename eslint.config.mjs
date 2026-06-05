import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import {defineConfig} from "eslint/config";


export default defineConfig([
    {files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], plugins: {js}, extends: ["js/recommended"]},
    {files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], languageOptions: {globals: {...globals.browser, ...globals.node}}},
    tseslint.configs.recommended,
    {
        rules: {
            // Disable the rule that requires explicit return types on functions
            "@typescript-eslint/explicit-function-return-type": "off",
            // Disable the rule that requires explicit return types on variables
            "@typescript-eslint/explicit-module-boundary-types": "off",
            // Disable the rule that requires no unused variables
            "@typescript-eslint/no-unused-vars": "off",
            // Disable the rule that prevents the use of 'any' type
            "@typescript-eslint/no-explicit-any": "off",
            // Disable the rule that requires no console statements
            "@typescript-eslint/ban-ts-comment": "off",
            "no-console": "off",
        }
    }
]);
