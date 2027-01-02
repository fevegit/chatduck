<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/chatduck-logo-on-dark.svg">
    <img src="docs/images/chatduck-logo-on-light.svg" width="420" alt="ChatDuck">
  </picture>
</p>

<p align="center">Pause or lower your media while you dictate to ChatGPT, then restore it.</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/fevegit/chatduck/main/ChatGPT-Audio-Ducking.user.js"><strong>Install userscript</strong></a> ·
  <a href="https://github.com/fevegit/chatduck/releases/download/v2.8.14/ChatDuck-Windows-Agent-2.8.14-x64.msi"><strong>Download Windows Agent</strong></a> ·
  <a href="https://github.com/fevegit/chatduck/releases/tag/v2.8.14">v2.8.14</a> ·
  <a href="LICENSE">MIT License</a> ·
  <a href="README.es.md">Español</a>
</p>

ChatDuck is an open-source userscript that coordinates media playback with ChatGPT voice dictation. It works on its own in the browser. An optional Windows Agent extends it to selected desktop apps.

## Features

- Pause or duck HTML5 audio and video in the browser.
- Set the volume used during dictation.
- Add per-website overrides and exclusions.
- Control selected Windows media sessions, including supported Spotify and Plex sessions, through the Agent.
- Restore the previous playback state when dictation ends.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) in a desktop browser.
2. [Install the userscript](https://raw.githubusercontent.com/fevegit/chatduck/main/ChatGPT-Audio-Ducking.user.js) and confirm in Tampermonkey.
3. Open **ChatGPT Audio Ducking → Open ChatDuck settings** from the Tampermonkey menu.
4. For desktop apps, install the [Windows Agent](https://github.com/fevegit/chatduck/releases/download/v2.8.14/ChatDuck-Windows-Agent-2.8.14-x64.msi), launch it and pair it from ChatDuck settings.

The Agent requires Windows 10 version 1809 or later (x64) and the .NET 10 Desktop Runtime (x64). The MSI is **unsigned**; each release includes SHA-256 checksums. To remove either component, see the [uninstall guide](docs/UNINSTALL.md).

## Limitations

- Web Audio-only playback, closed shadow roots and custom players without controllable HTML media are not supported.
- ChatGPT and communication sites are excluded from media control by default.
- The optional tab-mute fallback mutes the whole tab.
- In desktop apps, pausing needs media-key support and ducking needs an accessible audio session. The Agent does not change the Windows master volume.

## Screenshots

<table>
  <tr>
    <th width="50%">General</th>
    <th width="50%">Web</th>
  </tr>
  <tr>
    <td><img src="docs/images/chatduck-2.8.14-settings-general-dark-en.webp" alt="General settings: ducking mode and dictation volume"></td>
    <td><img src="docs/images/chatduck-2.8.14-settings-browser-dark-en.webp" alt="Web settings: universal control, exclusions and overrides"></td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/chatduck-2.8.14-settings-windows-dark-es.webp" width="576" alt="Windows settings, in Spanish, with the Agent connected and two apps enabled"><br>
  <sub>Windows Agent connected (Spanish interface)</sub>
</p>

<sub>ChatDuck 2.8.14. General and Web show the release interface with example settings; the Windows view is a capture of a connected Agent.</sub>

## Performance

One idle 14-second sample of Agent 2.8.14 on the maintainer's computer:

| Component | CPU | Resident memory | Private memory | GPU |
| --- | ---: | ---: | ---: | --- |
| Windows Agent | 0.000% | 51.9 MiB | 35.4 MiB | No active 3D/compute engine counter |
| Userscript | Not attributable | Not attributable | Not attributable | Not attributable |

This is not a playback or dictation benchmark, and other computers may differ. Browser counters cannot separate a userscript from shared browser processes. See the [measurement notes](docs/performance-audit-2.8.14.md).

## Privacy

ChatDuck has no analytics, telemetry, accounts or remote control service. The userscript does not request microphone or camera access. The Agent communicates over loopback, authenticates commands after pairing and stores its configuration locally. See [Privacy](docs/PRIVACY.md), [Permissions](docs/PERMISSIONS.md) and [Security](docs/SECURITY.md).

## Contributing

This is a personal, AI-assisted project developed primarily for my own use and shared publicly so others can benefit from it. I work on multiple projects independently, with limited time and AI resources. My focus is on making the software useful and functional; some details may remain unpolished. Regular updates, dedicated support and continuous maintenance are not guaranteed.

If you find a bug, have an idea for a useful feature, or make an improvement for your own use, feel free to share it through an issue or a pull request so others can benefit from it too. Contributions are entirely optional and always welcome. I'll review them whenever possible before merging.

Read the [development guide](docs/DEVELOPMENT.md) before making changes.

## License

[MIT](LICENSE). Third-party components keep their own notices and terms. ChatDuck is free; [Ko-fi support](https://ko-fi.com/fevee) is voluntary and unlocks nothing.
