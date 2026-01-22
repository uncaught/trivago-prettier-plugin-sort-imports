# Demonstration

@trivago/prettier-plugin-sort-imports breaks formatting in Jetbrains IDEs since version 6. Jetbrains IDEs use range formatting.

```bash
npm install
npm run prettier -- --range-start=0 --range-end=53 hello.js
```

## Expected output

```js
#!/usr/local/bin/node
import { inspect } from "util";

process.stdout.write(inspect({ foo: true }) + "\n");
```

## Actual output

```js
#!/usr/local/bin/node
import { inspect } from "util";




process.stdout.write(inspect({ foo: true }) + "\n");
```
