<a name="v0.1.1"></a>
## [v0.1.1](https://github.com/origin-1/sync-readable/releases/tag/v0.1.1) (2026-12-27)

* Fixed handling of input streams that emit a `close` event before they have finished ending, like the streams returned by `dest` in gulp 5.
The output stream no longer closes before emitting all data and an `end` event.

<a name="v0.1.0"></a>
## [v0.1.0](https://github.com/origin-1/sync-readable/releases/tag/v0.1.0) (2026-09-13)

* Fixed handling of legacy streams.
* Fixed handling of mixed-mode duplex streams.
* Extended documentation.

<a name="v0.0.2"></a>
## [v0.0.2](https://github.com/origin-1/sync-readable/releases/tag/v0.0.2) (2024-03-17)

Initial release.
