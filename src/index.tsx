import { createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot } from "@opentui/react";

import { Modrinth } from "typerinth";

const name: String = "RinthTui"

const modrrinth = new Modrinth({
  userAgent: `${name}/V0.0.1-DEV`
})


function App() {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="flex-end">
        <ascii-font font="tiny" text="RinthTui" />
        <text attributes={TextAttributes.DIM}>By: Evokerking1</text>

      </box>
    </box>
  );
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
