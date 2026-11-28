# Change Log

All notable changes to the "stof" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [0.4.0]

Highlighting updated for Stof 0.12:

- Triple quoted strings (`"""`), with their `${ .. }` expressions highlighted as code and `\${` as a literal.
- Expression bodies (`fn double(x: int) -> int x * 2`): an attribute or field on the next line is highlighted as
  one again, instead of as part of the function.
- Function signature types (`f: fn(int) -> int`): `fn` is a type there, not a call.
- `Infinity` and `NaN` literals.

## [0.3.0]

Language server support (needs the Stof CLI with `stof lsp`, see the README):

- Errors and warnings as you type, including errors in imported files.
- Outline of objects, types, fields, and functions.
- Go to definition for paths, functions (including ones from a type), types, and imports.
- Hover for signatures, field types and values, doc comments, and library function docs.
- Completion for paths (`self.`), library functions (`Num::`), types, variables, and keywords.
- Go to definition, hover, and references for local variables and parameters, including ones from destructuring
  (`const { name, age } = user;`, Stof 0.10.5).
- Files in a package (a `pkg.stof` in their folder or above) are checked with the whole package.
- Find all references and rename across open Stof files.
- `stof.server.path` setting for where the CLI is.

## [0.2.0]

Highlighting updated for Stof 0.10.3:

- `using` declarations and expressions (`using tmp = new { .. }`, `f(using new { .. })`).
- Library calls: `Num::round(..)`, `Lib?::func(..)` (the library is highlighted as a namespace).
- `?.`, `??`, loop labels (`^outer`, `continue ^outer`), and semantic versions (`0.7.0-beta.1`).
- Attribute names (`#[test]`, `#[schema(..)]`) and the code inside attributes.
- Template string expressions (`${ .. }`) are highlighted as code.
- Fields after a dot, prototype calls (`self.area<Shape>()`), `this`, and `async fn`.
- Unit types are only highlighted where a type goes (`ttl: ms`, `MiB memory: 2GB`, `x as GiB`), so variables
  named `s`, `m`, or `ms` aren't.
- Removed syntax Stof no longer has: the `type` keyword, `#"..."#` strings, ranges, and `@`.
- Doc comments (`///`, `/** */`) continue on Enter.

## [0.1.x]

- Initial releases