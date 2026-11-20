# Server helpers

GIANT is JavaScript: `giant.js` runs in the browser. These are small, optional
helpers that render HTML on a server, which GIANT then takes over. Each one
escapes text and attribute values, and leaves out event handlers, GIANT's own
attributes (`state`, `on`, `emit`) and `javascript:` URLs.

| helper       | run                                        | test                |
| ------------ | ------------------------------------------ | ------------------- |
| [rust](rust) | `cargo run` (a macro DSL: `div! { ... }`)  | `cargo test`        |
| [aela](aela) | `aec build && ./build/giant-ssr`           | `aec test giant.ae` |

Both serve the same example page on http://127.0.0.1:8080.
