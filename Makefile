install: 
	npm ci
publish:
	npm publish --dry-run 
lint:
	npm run lint
lint-fix:
	npm run lint:fix
test:
	npm run test