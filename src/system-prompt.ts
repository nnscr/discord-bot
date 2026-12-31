import { readFileSync } from "fs"

export function loadSystemPrompt(): string {
    try {
        return readFileSync("var/system-prompt.md", "utf8")
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error
        return readFileSync("ai/system-prompt.md", "utf8")
    }
}
