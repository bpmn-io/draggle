# Changelog

All notable changes to [@bpmn-io/draggle](https://github.com/bpmn-io/draggle) are documented here. We use [semantic versioning](http://semver.org/) for releases.

The draggle release history starts with version [4.0.0](#400). For a complete changelog of previous dragula releases, please visit the [origin project](https://github.com/bevacqua/dragula).

## Unreleased

_**Note:** Yet to be released changes appear here._

- `FIX`: make importing draggle free of DOM side effects, allowing usage in Web Workers and Node
- `FIX`: no longer define `window.global`; polyfill it yourself if you rely on it

## 4.2.1

- `FIX`: prevent secondary touches from starting drags ([#14](https://github.com/bpmn-io/draggle/pull/14))
- `FIX`: prevent copied items from retaining touch-drag styles ([#14](https://github.com/bpmn-io/draggle/pull/14))

## 4.2.0

- `FEAT`: support touch dragging ([#13](https://github.com/bpmn-io/draggle/pull/13))
- `FIX`: restore items on cancelled drags ([#13](https://github.com/bpmn-io/draggle/pull/13))

## 4.1.1

- `FIX`: fix packaging ([6b98ae1](https://github.com/bpmn-io/draggle/commit/6b98ae1e07a64bc15561bdd3c454bbc90bda046e))

## 4.1.0

- `FEAT`: implemented offset transform option ([948a54e7](https://github.com/bpmn-io/draggle/commit/948a54e71956caa7990f864893c81ffa14f75400))
- `CHORE`: refactored and cleaned old draggle code (see commit history for details)

## 4.0.0

Initial release :tada:
