import { createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot } from "@opentui/react";

import { Modrinth } from "typerinth";

import { createDefaultOpenTuiKeymap } from "@opentui/keymap/opentui"
import NodeCache from "node-cache";
import { LoadingAnimation } from "./animation";



const renderer = await createCliRenderer({
  exitOnCtrlC: true
})
const keymap = createDefaultOpenTuiKeymap(renderer)

keymap.registerLayer({
  commands: [
    {
      name: "app.quit",
      run() {
        renderer.destroy()
      }
    }
  ],
})

const name: String = "RinthTui"
const version: String = "V0.0.1-DEV"

const modrinth = new Modrinth({
  userAgent: `${name}/${version}`,
  cache: new NodeCache({
    stdTTL: 330
  })
})

function App() {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="flex-end">
        <ascii-font font="tiny" text="RinthTui" />
        <text attributes={TextAttributes.DIM}>By: Evokerking1</text>
        <LoadingAnimation />
      </box>
    </box>
  );
}

createRoot(renderer).render(<App />);
