import tseslint from "typescript-eslint";
import hooks from "eslint-plugin-react-hooks";
export default tseslint.config(
	{ ignores: ["dist/**", "src/routeTree.gen.ts", ".wrangler/**"] },
	...tseslint.configs.recommended,
	{
		plugins: { "react-hooks": hooks },
		rules: {
			"react-hooks/set-state-in-effect": "error",
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "warn",
		},
	},
);
