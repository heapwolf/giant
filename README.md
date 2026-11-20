# GIANT

[GIANT.JS](https://heapwolf.github.io/giant/src/components/index.html)

## Using it

`index.js` exports the core and every component, so one import is enough:

```js
import { html, createRoot, Button, Card, Dialog, toast } from 'giant';   // or './path/to/giant/index.js' without a bundler
```

Add `giant.css` for the styles.

## Server rendering

GIANT is a JavaScript library. To render its markup on a server, see the optional helpers in [server/](server) (Rust, Aela).
