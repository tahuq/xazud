# rugurap: clipboard history Node.js

Small to install and quick to set up through one config file, rugurap remembers what you copied so it is not lost the moment you copy something else.

## Overview

The system clipboard holds a single item. Copy a command, then copy a path, and the command is gone. rugurap watches the clipboard, stores each new text entry with the time it appeared and lets you search or restore any of them from the terminal. It is a local tool: entries stay in a file on your own disk and nothing is sent anywhere. Since clipboards often carry passwords, you can tell it which patterns to skip and how long to keep the rest.

## Installation

Copy the rugurap file into a directory on your PATH. A copy you compiled yourself is installed in just that way.

```
cp rugurap ~/bin/rugurap
chmod +x ~/bin/rugurap
```

## Usage

```
rugurap watch
rugurap list --batch 750
rugurap search "ssh " | head
rugurap restore 12
```

The first command records in the background of a terminal. The others look through what was captured and put entry twelve back on the clipboard, ready to paste.

Skip patterns and retention live in .ruguraprc in your home folder.

It is for developers who shuttle commands between a browser, a terminal and an editor all day, and for writers who collect quotations before arranging them. Once it has run for a week, reaching back for an earlier copy becomes second nature.

## Choosing retention

Short retention limits exposure; long retention rescues more. Many people settle on a day or two for general work and clear the list by hand when a task involved credentials. Write the choice into the config so it applies without thought.

## Options

- --batch N entries shown or exported per group, 750 at most.

- --timeout N gives up on a clipboard read after N seconds; default 15.

- --port N local browser list, default 37291.

- --config FILE alternative settings.

Browse and click to copy at http://localhost:37291 while the watcher runs.

## Exit codes

| Status | What it tells you | | --- | --- | | 0 | ok | | 1 | the clipboard could not be read, or other problems | | 3 | bad input, like an entry number that does not exist |

## Example output

```
14  10:42  git rebase --continue
13  10:40  /var/www/site/config
12  10:31  ssh deploy@staging.test
11  10:05  Dear team, the release moves to...
```

## Keeping secrets out

Add patterns that match tokens and keys, and pause the watcher before copying from a password manager. History is convenient precisely because it forgets nothing, which is the same reason to be careful. Clear it after handling anything sensitive.

## Starting automatically

Launch the watcher from your session's startup settings so that history exists when you need it. A tool started only after something was lost cannot bring it back.

## Finding an old snippet

Search for a distinctive word rather than scrolling. Entries are kept whole, including line breaks, so a copied function comes back exactly as it was taken.

## If nothing is recorded

Confirm the watcher is still running and that it started inside your graphical session. A process launched from a remote login often sees a different clipboard, or none. The status after a manual listing will say whether reading failed.

## Limitations

Only text is stored; images and files are ignored. Two copies made within a very short moment may register as one. Some remote desktop sessions hide their clipboard from local programs. Groups never exceed 750 entries, and a read that stalls beyond 15 seconds is skipped. The history file is not encrypted, so protect it with ordinary file permissions.
