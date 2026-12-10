# CHANGELOG

### Changelog is no longer maintained

Please see the [releases page](https://github.com/react-native-community/datetimepicker/releases)

## [9.3.1](https://github.com/react-native-datetimepicker/datetimepicker/compare/v9.3.0...v9.3.1) (2026-12-10)


### Bug Fixes

* **android:** align timeZoneName native spec types ([#1074](https://github.com/react-native-datetimepicker/datetimepicker/issues/1074)) ([edf1bfd](https://github.com/react-native-datetimepicker/datetimepicker/commit/edf1bfd7b5b43dc660f0614f8b5278714e3c6f2f))
* **android:** only configure kotlinOptions when the Kotlin Android plugin is applied ([#1080](https://github.com/react-native-datetimepicker/datetimepicker/issues/1080)) ([a174fdc](https://github.com/react-native-datetimepicker/datetimepicker/commit/a174fdcbd17842ffd333685b44b2d7ad03f287c2))
* **android:** open material date picker on the value's day in the target timezone ([#1078](https://github.com/react-native-datetimepicker/datetimepicker/issues/1078)) ([608a94c](https://github.com/react-native-datetimepicker/datetimepicker/commit/608a94ca8f58fe9f218bec830d8839b142d6c063))
* **ios:** avoid crash when changing timeZone with minimumDate or maximumDate set ([#1079](https://github.com/react-native-datetimepicker/datetimepicker/issues/1079)) ([26add37](https://github.com/react-native-datetimepicker/datetimepicker/commit/26add370c74be0fb3acf6d8572c6d61b16d36400)), closes [#1028](https://github.com/react-native-datetimepicker/datetimepicker/issues/1028)

## [9.3.0](https://github.com/react-native-datetimepicker/datetimepicker/compare/v9.2.2...v9.3.0) (2026-11-04)


### Features

* **ios:** add Swift Package Manager support ([#1073](https://github.com/react-native-datetimepicker/datetimepicker/issues/1073)) ([f07ffd5](https://github.com/react-native-datetimepicker/datetimepicker/commit/f07ffd52b5af1b9461b7932834877d9beab5cad8))

## [9.2.2](https://github.com/react-native-datetimepicker/datetimepicker/compare/v9.2.1...v9.2.2) (2026-10-21)


### Bug Fixes

* **android:** allow dates before 1970 when only maximumDate is set ([#1067](https://github.com/react-native-datetimepicker/datetimepicker/issues/1067)) ([3e8603c](https://github.com/react-native-datetimepicker/datetimepicker/commit/3e8603c1bb53148d53dffbd148b3d33aa63b6dad))
* **android:** announce real minutes for spinner with minuteInterval ([#1071](https://github.com/react-native-datetimepicker/datetimepicker/issues/1071)) ([ed3df63](https://github.com/react-native-datetimepicker/datetimepicker/commit/ed3df63814b48a7aec5196a2dae4b8f5c29bcfdd))

## [9.2.1](https://github.com/react-native-datetimepicker/datetimepicker/compare/v9.2.0...v9.2.1) (2026-09-07)


### Bug Fixes

* **android:** reopen picker when design prop changes ([#1055](https://github.com/react-native-datetimepicker/datetimepicker/issues/1055)) ([c324523](https://github.com/react-native-datetimepicker/datetimepicker/commit/c324523f97c1f30f4b3ba71d8860249c65bebd68))
* **android:** skip explicit Kotlin plugin when AGP provides built-in Kotlin ([#1058](https://github.com/react-native-datetimepicker/datetimepicker/issues/1058)) ([8a5abf2](https://github.com/react-native-datetimepicker/datetimepicker/commit/8a5abf2b77ce114bbebecddd18f1bd48da8cfea3))
* **types:** allow design argument in DateTimePickerAndroid.dismiss ([#1059](https://github.com/react-native-datetimepicker/datetimepicker/issues/1059)) ([4621a0d](https://github.com/react-native-datetimepicker/datetimepicker/commit/4621a0dd8edb8cbf8c05e7074e58b6cc5a3dd8f7))
* **windows:** respect the timeZoneOffsetInSeconds prop ([#1061](https://github.com/react-native-datetimepicker/datetimepicker/issues/1061)) ([dcc4611](https://github.com/react-native-datetimepicker/datetimepicker/commit/dcc46110a5997b4bf7cb6aeaa411b9f335221493))

## [9.2.0](https://github.com/react-native-datetimepicker/datetimepicker/compare/v9.1.0...v9.2.0) (2026-08-31)


### Features

* **android:** support inner time picker text color ([#1052](https://github.com/react-native-datetimepicker/datetimepicker/issues/1052)) ([91788ec](https://github.com/react-native-datetimepicker/datetimepicker/commit/91788ec0978d5b761ad721e81df4c86d4331cc77))


### Bug Fixes

* **ios:** correct Flow prop type from enabled to disabled ([#1048](https://github.com/react-native-datetimepicker/datetimepicker/issues/1048)) ([b318cb7](https://github.com/react-native-datetimepicker/datetimepicker/commit/b318cb7da0d74079c8008adf92393e4884676119))
* resolve config plugins through Expo ([#1053](https://github.com/react-native-datetimepicker/datetimepicker/issues/1053)) ([5db4a48](https://github.com/react-native-datetimepicker/datetimepicker/commit/5db4a48416f292f6661c2333b8d56c2f6644752b))

## [9.1.0](https://github.com/react-native-datetimepicker/datetimepicker/compare/v9.0.0...v9.1.0) (2026-03-17)


### Features

* introduce more granular event listeners ([#1040](https://github.com/react-native-datetimepicker/datetimepicker/issues/1040)) ([ad3f799](https://github.com/react-native-datetimepicker/datetimepicker/commit/ad3f79933cc1a3c87bf70308524894fe6574b345))

## [9.0.0](https://github.com/react-native-datetimepicker/datetimepicker/compare/v8.6.0...v9.0.0) (2026-03-16)


### ⚠ BREAKING CHANGES

* **android:** remove deprecated positiveButtonLabel, negativeButtonLabel, neutralButtonLabel props ([#1039](https://github.com/react-native-datetimepicker/datetimepicker/issues/1039))

### Features

* **android:** remove deprecated positiveButtonLabel, negativeButtonLabel, neutralButtonLabel props ([#1039](https://github.com/react-native-datetimepicker/datetimepicker/issues/1039)) ([4e463d3](https://github.com/react-native-datetimepicker/datetimepicker/commit/4e463d3fedf8e012e3349990351e1faae061bbe7))


### Bug Fixes

* **android:** material date picker off by one day ([#1031](https://github.com/react-native-datetimepicker/datetimepicker/issues/1031)) ([2577e71](https://github.com/react-native-datetimepicker/datetimepicker/commit/2577e7117a78f275a17b971278c76fcdd01ad2e6))

## [8.6.0](https://github.com/react-native-datetimepicker/datetimepicker/compare/v8.5.1...v8.6.0) (2026-01-06)


### Features

* **android:** date picker startOnYearSelection ([#1004](https://github.com/react-native-datetimepicker/datetimepicker/issues/1004)) ([8dc498d](https://github.com/react-native-datetimepicker/datetimepicker/commit/8dc498d4f4be0c340496fb1757a683e1eccf23ac))

## [8.5.1](https://github.com/react-native-datetimepicker/datetimepicker/compare/v8.5.0...v8.5.1) (2025-11-25)


### Bug Fixes

* **ios:** internal picker state persisting with recycling ([#1026](https://github.com/react-native-datetimepicker/datetimepicker/issues/1026)) ([48e89d2](https://github.com/react-native-datetimepicker/datetimepicker/commit/48e89d2020b4b87552bc63a869e37db2376f94d2))

## [8.5.0](https://github.com/react-native-datetimepicker/datetimepicker/compare/v8.4.7...v8.5.0) (2025-10-26)


### Features

* remove deprecated react native api usages ([#950](https://github.com/react-native-datetimepicker/datetimepicker/issues/950)) ([1ff05e1](https://github.com/react-native-datetimepicker/datetimepicker/commit/1ff05e180817318a99e086643f89ddd4e8ff5549))

## [8.4.7](https://github.com/react-native-datetimepicker/datetimepicker/compare/v8.4.6...v8.4.7) (2025-10-26)


### Bug Fixes

* **ci:** correct repo url ([#1018](https://github.com/react-native-datetimepicker/datetimepicker/issues/1018)) ([933f8dd](https://github.com/react-native-datetimepicker/datetimepicker/commit/933f8dd39190b3e89034b843456d06d84cf7b278))

## [8.4.6](https://github.com/react-native-datetimepicker/datetimepicker/compare/v8.4.5...v8.4.6) (2025-10-26)


### Bug Fixes

* **ios:** avoid min&gt;max date picker crash ([#1009](https://github.com/react-native-datetimepicker/datetimepicker/issues/1009)) ([08db857](https://github.com/react-native-datetimepicker/datetimepicker/commit/08db8575d7167d03a8aa2aeaade84957f2ddc0ba))

### 2.6.0

- Add time picker for Windows [#206](https://github.com/react-native-community/datetimepicker/pull/206)

### 2.5.0

- feat: add minute interval on Android [#177](https://github.com/react-native-community/datetimepicker/pull/177)

### 2.4.3

- Fix TS typings [#197](https://github.com/react-native-community/datetimepicker/pull/197)
- document working with dark mode [#204](https://github.com/react-native-community/datetimepicker/pull/204)

### 2.4.2

- Make react-native-windows optional [#191](https://github.com/react-native-community/datetimepicker/pull/191)

### 2.4.1

- allow compiling with xcode 10 [#186](https://github.com/react-native-community/datetimepicker/pull/186)

### 2.4.0

- Add Windows date picker [#157](https://github.com/react-native-community/datetimepicker/pull/157)
- Update Example App to RN 0.62.2 [#146](https://github.com/react-native-community/datetimepicker/pull/146)
- throw when invalid props are passed to android picker [#148](https://github.com/react-native-community/datetimepicker/pull/148)
- Recommend npx pod-install for setup instructions [#159](https://github.com/react-native-community/datetimepicker/pull/159)

### 2.3.2

- Fix android nougat display spinner [#118](https://github.com/react-native-community/datetimepicker/pull/118)

### 2.3.1

- fix typescript compilation errors #138, #143
- use yarn for managing deps (this should not influence consumers)

### 2.3.0

- add `textColor` prop for iOS: [#127](https://github.com/react-native-community/datetimepicker/pull/127)

### 2.2.3

- Fix iOS picker's styling bug where picker would be fixed to 216px height no matter what `style` was applied to the picker. This is because previously, the picker was always wrapped in a `View` which was now removed. Since `style` prop was never documented in this package, we do not consider this a breaking change. Now `style` can correctly apply specific height settings and flex. NOTE: this only works with View style property type. [#120](https://github.com/react-native-community/react-native-datetimepicker/pull/120)
- update readme example code [#124](https://github.com/react-native-community/react-native-datetimepicker/pull/124)

### 2.2.2

- Fix android time picker returning today's date instead of the given date [#115](https://github.com/react-native-community/react-native-datetimepicker/pull/115)

### 2.2.1

- Fix missing return statement [#107](https://github.com/react-native-community/react-native-datetimepicker/pull/107)

### 2.2.0

- Fix podspec to get source from tag [#103](https://github.com/react-native-community/react-native-datetimepicker/pull/103)
- fix prettier usage [#102](https://github.com/react-native-community/react-native-datetimepicker/pull/102)
- Introduce neutral button via neutralButtonLabel on Android pickers [#93](https://github.com/react-native-community/react-native-datetimepicker/pull/93)
- update readme [#100](https://github.com/react-native-community/react-native-datetimepicker/pull/100)

### 2.1.2

- Fix Android Nougat datetime picker mode="spinner" [#47](https://github.com/react-native-community/react-native-datetimepicker/pull/47)

### 2.1.1

- Add `countdown` option to iOSMode types [#31](https://github.com/react-native-community/react-native-datetimepicker/pull/31)
- Added TS type definition file path to package.json [#77](https://github.com/react-native-community/react-native-datetimepicker/pull/77)
- Improved readme [#33](https://github.com/react-native-community/react-native-datetimepicker/pull/33), [#39](https://github.com/react-native-community/react-native-datetimepicker/pull/39), [#46](https://github.com/react-native-community/react-native-datetimepicker/pull/46), [#97](https://github.com/react-native-community/react-native-datetimepicker/pull/97)

### 2.1.0

- [#25] Add typescript definitions.
- [#22] Fix backtick in documentation.

### 2.0.0

- [#13] Update to `react-native@0.60`

### 1.0.0

- [#7] Adding Readme.md and docs
- [#6] Detox tests added
- [#5] Adjust CHANGELOG.md to have links at bottom of markdown
- [#4] Fixing iOS React import and cleaning iOS example project
- [#3] Using @react-native-community/eslint-config

[#3]: https://github.com/react-native-community/react-native-datetimepicker/pull/3
[#4]: https://github.com/react-native-community/react-native-datetimepicker/pull/4
[#5]: https://github.com/react-native-community/react-native-datetimepicker/pull/5
[#6]: https://github.com/react-native-community/react-native-datetimepicker/pull/6
[#7]: https://github.com/react-native-community/react-native-datetimepicker/pull/7
[#13]: https://github.com/react-native-community/react-native-datetimepicker/pull/13
[#22]: https://github.com/react-native-community/react-native-datetimepicker/pull/22
[#25]: https://github.com/react-native-community/react-native-datetimepicker/pull/25
