# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Tracking cameras: gain, exposure compensation on/off, image, sharpness, mirror and flip actions and presets.
- The camera type can be changed in the connection settings.
- Speeds and preset numbers can use variables and expressions.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.

### Fixed

- Changing the connection settings updates the list of actions, and sets the camera up again.
- The connection status shows when commands can't be sent.

## [1.0.2]

- Products are grouped into PTZ, box and tracking cameras.

## [1.0.1]

- Added support for the VC-TR1 camera.

## [1.0.0]

- First release, for the VC-A50P, VC-A61P, VC-A71P, VC-BC301P, VC-BC601P and VC-BC701P.
