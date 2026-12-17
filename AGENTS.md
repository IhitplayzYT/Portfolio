# Portfolio project archive workflow

When adding a project to the portfolio, include its context archive in the same task. When changing a project's implementation or portfolio description, refresh its existing archive so it remains aligned with the site.

## Project summaries

- Keep exactly one Markdown archive per project directory at `summaries/<project-directory-name>.md`.
- Read the project itself before writing the page or archive. Use its source, README, manifests, examples, and actual file layout to describe it; do not invent APIs or behavior.
- Include the project name, portfolio entry name if different, era and sin, repository URL, current WIP status when applicable, a file and directory inventory, usage/build instructions, dependencies, and an index of declared functions, types, structs, traits, enums, interfaces, and other public components where relevant.
- Embed the complete contents of readable source, documentation, configuration, and dependency files, including standard lockfiles. Use suitable Markdown code fences and retain original relative paths. For project changes, refresh affected file contents, inventory entries, sizes, and hashes; remove stale references to files that no longer exist.
- Preserve the existing archive rather than creating a second summary for the same project. Keep large projects in one summary file, even when that file is very large.
- Do not copy credentials, private keys, local `.env` values, or other secrets. Exclude generated builds, caches, vendored/dependency checkout directories, binary/media/model assets, and bulk runtime or experiment outputs. Record excluded paths, sizes, and reasons so the archive documents the source tree's limits. Redact secret-like values found in otherwise included text.
- Keep the website's project entry and its summary consistent, including the project's assigned era/sin, repository link, description, and WIP label if present.
- If a project's source directory is later removed, retain its summary unless the user explicitly asks to remove the archive; it is the source context for that project.

## When updating the site

For a project addition or a meaningful project-page/content update, finish the matching summary in the same task and check that every project directory has one summary. A visual or navigation-only site change does not require regenerating unrelated project archives.
