# Change Log

All notable changes to the "stof" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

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