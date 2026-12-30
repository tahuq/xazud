# lotek

The same source file transpiles one way from the repository root and another way from inside a package.

Published 23 Dec 2026, 05:06 IST

When that happens, lotek reads your Babel configuration and shows which presets would be resolved from an unexpected directory.

Know where each preset really comes from.

## Why

Babel resolves a preset name relative to the folder of the configuration file that mentions it, walking up through node_modules. In a monorepo, .babelrc files and hoisted dependencies can lead one package to pick a different installed copy than its neighbour, or one that its own manifest never declares. It works until the hoisting layout changes. Then the build breaks or emits different code.

The person who hits it then compares configs that look identical and finds nothing.

Printing the chosen directory for each name ends that guesswork quickly.

## Install

```
pipx install lotek
```

## Usage

```
lotek .
lotek --strict-declared --show-paths packages/
```

```
from lotek import resolve_presets

for hit in resolve_presets("packages/web/.babelrc"):
    print(hit.name, hit.resolved_from, hit.inside_package)
```

Exit status 0 means every preset resolves from its own package, 1 means one comes from elsewhere or nowhere, and 2 means a config is not valid JSON5.

## Options

FlagWhat it changes

--strict-declaredRequire the preset in the nearest package.json

--show-pathsPrint the directory chosen for each

--pluginsApply the same analysis to plugins

--env NAMEInclude an env block

--allow-hoistedAccept the workspace root

## Edge cases it handles

- Shorthand names expand to the babel-preset- or @babel/preset- form.

- Relative paths starting with ./ are taken from the config's folder.

- The array form with options is reduced to its name.

- overrides entries are examined individually.

- Symlinked workspace packages are followed to their real location.

## FAQ

Does it cover babel.config.js? Executable configs are listed as unanalysed, since running them is avoided.

Is Node needed? The lookup algorithm is reimplemented and only the filesystem is read.

Why does a finding vanish after reinstalling? The package manager may have arranged directories differently.

## Limitations

Plug'n'Play layouts without node_modules are not modelled. Version differences are displayed only when two resolved copies can both be read.

## Example report

```
packages/web/.babelrc   preset-react   resolved at /repo/node_modules (undeclared)
packages/api/.babelrc   preset-env     own node_modules, ok
packages/ui/.babelrc    preset-flow    not installed
2 presets to review
```

## Testing

pytest builds fake dependency trees with nested and hoisted copies, then asserts which one is chosen.

An undeclared but hoisted preset is run with and without the strict option.

## Changelog

- 0.5.0: plugin analysis.

- 0.4.0: environment blocks.

- 0.3.1: scoped shorthand names expand correctly.
