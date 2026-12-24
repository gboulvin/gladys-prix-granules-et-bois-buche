# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-19

### Added

- Pellet price index read from Propellet (cloud, France): bulk, 15 kg bag, pallet and energy cost per kWh sensors, with history.
- Scene trigger `new_price_index`, scene action `refresh_prices`, dashboard widget `pellet_prices`.
- "Test the Propellet source" configuration button; manifest texts in en, fr, de and es; new cover image.

### Changed

- Removed the template demo devices, the Open-Meteo weather example, their scenes, widget and tests. SDK checked: `@gladysassistant/integration-sdk` 0.16.1 is already the latest version.

[Unreleased]: https://github.com/gboulvin/gladys-prix-granules-et-bois-buche/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-prix-granules-et-bois-buche/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-prix-granules-et-bois-buche/releases/tag/v1.1.0
