---
title: Commands
sidebar_position: 2
description: List of commands
---

## Commands

| Command          | Description                                                                     | Permission                 |
|------------------|---------------------------------------------------------------------------------|----------------------------|
| /hubbly          | Main command                                                                    | hubbly.command             |
| /setspawn        | Sets the spawnpoint                                                             | hubbly.command.setspawn    |
| /spawn           | Teleports to spawn                                                              | hubbly.command.spawn       |
| /lockchat        | Locks the chat                                                                  | hubbly.command.lockchat    |
| /fly             | Toggles between flight and doublejump (doublejump by default)                   | hubbly.command.fly         |
| /clearchat       | Clears chat                                                                     | hubbly.command.clearchat   |
| /hubbly give     | Gives items                                                                     | hubbly.command.give        |
| /hubbly reload   | Reloads the plugin                                                              | hubbly.command.reload      |
| /hubbly version  | Gets the plugin version                                                         | hubbly.command.version     |
| /hubbly help     | Gets plugin commands                                                            | hubbly.command.help        |
| /hubbly convert  | Converts legacy files                                                           | hubbly.command.convert     |
| /hubbly debug    | The debug command                                                               | hubbly.command.debug       |
| /hubbly worlds   | Worlds parent command, with subcommands: add, remove, check, list               | hubbly.command.worlds      |
| /hubbly movement | Movement command, used to set the movement system used (none, fly, doublejump   | hubbly.command.movement.*  |
## World Subcommands

| Command | Description                                                              | Permission |
|---------|--------------------------------------------------------------------------|------------|
| Add     | Adds a world to the disabled worlds list (also adds to config)           |            |
| Remove  | Removes a world from the disabled worlds list (also removed from config) |            |
| Check   | Checks if a world is in the disabled worlds list                         |            |
| List    | Lists all disabled worlds                                                |            |

## Movement Subcommands

| Command    | Description | Permission                         |
|:-----------|-------------|------------------------------------|
| NONE       |             | hubbly.command.movement.none       |
| DOUBLEJUMP |             | hubbly.command.movement.doublejump |
| FLY        |             | hubbly.command.movement.fly        |

