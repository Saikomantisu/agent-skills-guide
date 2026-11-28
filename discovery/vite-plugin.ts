import path from "node:path"
import type { Plugin } from "vite"

import { discoverSkills, pluginRoots, skillRoots } from "./discover.ts"

const ID = "virtual:installed-skills"
const RESOLVED = `\0${ID}`

/**
 * Scans the machine for skills whenever the app asks for `virtual:installed-skills`.
 * In dev, it watches the skill folders and reloads the page when skills are added or removed.
 */
export function installedSkills(): Plugin {
  return {
    name: "installed-skills",
    resolveId(id) {
      if (id === ID) return RESOLVED
    },
    load(id) {
      if (id !== RESOLVED) return
      const data = discoverSkills()
      this.info?.(`found ${data.skills.length} skills in ${data.sources.length} locations`)
      return `export default ${JSON.stringify(data)}`
    },
    configureServer(server) {
      const watched = [...skillRoots().map((r) => r.dir), ...pluginRoots()]
      server.watcher.add(watched)

      let timer: ReturnType<typeof setTimeout> | undefined
      const rescan = (file: string) => {
        if (!watched.some((root) => file === root || file.startsWith(root + path.sep))) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          const graph = server.environments.client.moduleGraph
          const mod = graph.getModuleById(RESOLVED)
          if (mod) graph.invalidateModule(mod)
          server.ws.send({ type: "full-reload" })
          server.config.logger.info("skills changed, rescanning", { timestamp: true })
        }, 300)
      }
      for (const event of ["add", "unlink", "addDir", "unlinkDir", "change"] as const) {
        server.watcher.on(event, rescan)
      }
    },
  }
}
