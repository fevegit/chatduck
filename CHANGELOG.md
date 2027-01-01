# Changelog

## 2.8.14

- Improved Windows media-session detection for Spotify and reduced delay in applying per-app WASAPI volume changes.
- Prioritized ChatGPT dictation attenuation when media state changes overlap.
- Reduced repeated browser detector and settings work, and removed idle polling where event-driven waits are sufficient. See the [2.8.11](docs/performance-audit-2.8.11.md) and [2.8.12](docs/performance-audit-2.8.12.md) audits for the measured cases and their limits.
- Updated Windows Agent package metadata and installer validation for the current release line.

## 2.8.10

- Fixed MSI interop memory sizing for native DWORD writes and corrected current-user product enumeration. The agent now safely fails closed when Windows Installer does not provide the requested product context.

## 2.8.9

- Removed the retired voice-control integration and its settings and protocol surface.
- Kept browser media control and selected Windows media-session controls.
- Consolidated the per-user Windows Agent package and release version.
- Preserved the existing Tampermonkey script identity for in-place updates.

Earlier published releases remain available in the [GitHub Releases history](https://github.com/fevegit/chatduck/releases).
