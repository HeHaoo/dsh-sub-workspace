# Affiliate workspaces

Give a DSH workspace extra writable directories beyond its own root, scoped per
workspace and effective on the next tool call.

## Usage

Every workspace row in the sidebar has an inline **Affiliate** button. Click it
to open the **Affiliate workspaces** panel:

- It lists the workspace's current affiliate paths; each can be **Remove**d.
- Enter a path in the input and click **Add** (or press Enter).
  - Absolute path, e.g. `/opt/src/other-repo` (Windows: `D:\src\other-repo`)
  - Home-relative: `~/src/other-repo` or `~` (expands to your home directory)
  - Relative to the workspace: e.g. `../other-repo`
  - `~someuser/...` is not supported and reports an error instead of guessing

Changes take effect on the next tool call — no restart and no need to reopen the
session. You can also ask the model to manage the paths with the `sub_workspace`
tool (`list`, `add`, `remove`, `set`, `check`).

## Path rules

A path must be an existing **directory** and must not be a symlink: the physical
path returned by `realpath` must equal the path you entered. `~` is expanded
first and then follows the same checks. Affiliates are scoped to a **workspace**
(all sessions in that directory share them), not to a single session.

## Notes

- Only applies in `workspace-write` mode.
- The plugin relies on the `tools`, `sandboxPolicy` and `workspaceRegistry`
  services; if one is missing the plugin stays inactive.
- Changes made outside the running process (for example editing
  `~/.dsh/sub-workspace/affiliates.json` by hand) can take up to about 1 second
  to become visible. Changes made through the panel or tool are immediate.
- Host-side code needs a DSH restart after an upgrade; the browser half refreshes
  with the page.
