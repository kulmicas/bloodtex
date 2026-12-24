# Where Blood got in the way

Blood 0.0.19 on macOS arm64. Each example was run by itself. None of them stopped the work.

**An Option's payload cannot be changed in place.** I keep the font in a `Vec` of zero or one because of this.

```
let x: Option<Box> = .Some(Box { items: [] })
if mut x is .Some(b) { b.items.push(1) }
// rejected syntax_error: `mut` is an ownership keyword; use `r#mut` to name it
```

**`if try f() is .Ok(x)` does not bind `x`,** and the message is about something else.

```
if try one() is .Ok(x) { return x.to_u8() }
// rejected unbound_name: x is not bound; did you mean std.f32.E or std.f64.E?
```

`one() catch { _ => { ... } }` works instead.

**An enum error cannot be caught by its type's name,** though a struct error can (`Overflow { .. }`). So `_` it is, and
then `blood lint` warns about `silent_catch`.

```
enum Oops { Bad }
let x = one() catch { Oops => 3 }
// rejected unsupported_pattern: a bare `Oops` is no variant of the matched type
```

**Using `terminal` needs an FFI line in your own package,** even with no C of your own:
`ffi: Ffi { symbols: [] }`. The hint in the error does say so, but writes it as `.Some { value: ... }`.

**`dbg` in a release test prints nothing and does not say so.** `blood build` warns that it is stripped;
`blood test --release --show-output` shows only `()`.

**`blood profile --release --sample` gave no samples here:** `sample_failed: sample produced no readable output file`.
The fuzzer's own timers did the job instead.

What went well: no FFI at all in the library, `vt` as a real kitty terminal
inside a unit test, and cross-building for Linux with one flag.

**Inside a method, a function of the same name is out of reach,** and the message is about its arguments. `p.twice(...)` with the
namespace works.

```
namespace p
fn twice(n: u64, more: u64) -> u64 { n * 2 + more }
fn Box.twice(b: Box) -> u64 { twice(b.n, 1) }
// rejected argument_arity_mismatch: expected 1 argument, got 2 ... (p.Box.twice)
```
