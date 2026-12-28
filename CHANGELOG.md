# Changelog

## [0.21.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.20.0...kennybot-v0.21.0) (2026-12-28)


### Features

* add !kfeature to switch the raid game or OKRAMARKET off per channel ([#137](https://github.com/nikkibreanne/kennyBot/issues/137)) ([2d44a8c](https://github.com/nikkibreanne/kennyBot/commit/2d44a8c83f958191644ede39a9cd4dbe492cff82))


### Bug Fixes

* **deps:** bump cross-spawn ([#135](https://github.com/nikkibreanne/kennyBot/issues/135)) ([cbecdec](https://github.com/nikkibreanne/kennyBot/commit/cbecdec811c98cb0cc71d18e91b7361203362e82))
* **deps:** bump firebase-admin ([#136](https://github.com/nikkibreanne/kennyBot/issues/136)) ([5b76320](https://github.com/nikkibreanne/kennyBot/commit/5b76320a29568754c5b26334d984865e338021fd))
* **deps:** bump firebase-admin ([#140](https://github.com/nikkibreanne/kennyBot/issues/140)) ([c5bf485](https://github.com/nikkibreanne/kennyBot/commit/c5bf485d81a895d6ce844151cdd44754344187fc))
* **deps:** bump the production-security group across 1 directory with 2 updates ([#139](https://github.com/nikkibreanne/kennyBot/issues/139)) ([2c01fed](https://github.com/nikkibreanne/kennyBot/commit/2c01fedd6c4e25a23dce3b30d414f7e08abdf238))

## [0.20.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.19.1...kennybot-v0.20.0) (2026-11-23)


### Features

* add !kcommand to switch commands off per channel ([#130](https://github.com/nikkibreanne/kennyBot/issues/130)) ([409c35a](https://github.com/nikkibreanne/kennyBot/commit/409c35a3222ddb4df26bda67d59f51002f13d52a))
* add still-live social reminder, only after 3h live ([#131](https://github.com/nikkibreanne/kennyBot/issues/131)) ([0f54d5c](https://github.com/nikkibreanne/kennyBot/commit/0f54d5c49edb973368256eb5dfe716bfcbe160af))

## [0.19.1](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.19.0...kennybot-v0.19.1) (2026-11-22)


### Bug Fixes

* **deps:** bump the production group across 1 directory with 2 updates ([#126](https://github.com/nikkibreanne/kennyBot/issues/126)) ([eaed446](https://github.com/nikkibreanne/kennyBot/commit/eaed446611d80a5510bbacb1bff37600347629a1))

## [0.19.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.18.0...kennybot-v0.19.0) (2026-11-20)


### Features

* add Los Angeles weather command ([#124](https://github.com/nikkibreanne/kennyBot/issues/124)) ([32e9f6e](https://github.com/nikkibreanne/kennyBot/commit/32e9f6eb91a70930c641c9a509f0222b24083afc))

## [0.18.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.17.1...kennybot-v0.18.0) (2026-10-22)


### Features

* **reminders:** announce Nikki's social links every 45 minutes ([#119](https://github.com/nikkibreanne/kennyBot/issues/119)) ([4fcc438](https://github.com/nikkibreanne/kennyBot/commit/4fcc4386f7bd2480fb2dc7fadba5b920d58ad8d9))


### Bug Fixes

* **deps:** bump dotenv from 18.0.5 to 18.0.7 in the production group ([#116](https://github.com/nikkibreanne/kennyBot/issues/116)) ([bf7f065](https://github.com/nikkibreanne/kennyBot/commit/bf7f0658db0d5587749bf04a586969d232b6694c))

## [0.17.1](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.17.0...kennybot-v0.17.1) (2026-10-12)


### Bug Fixes

* **chase:** see a pursuit, not just an orbit — the aircraft channel's first real miss ([#114](https://github.com/nikkibreanne/kennyBot/issues/114)) ([8b6804c](https://github.com/nikkibreanne/kennyBot/commit/8b6804c7071fcadc9bed14c7db2a00e1bb9e5399))

## [0.17.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.16.1...kennybot-v0.17.0) (2026-10-08)


### Features

* **chase:** ADS-B aircraft corroboration, gated so a busy sky can't invent a chase ([#113](https://github.com/nikkibreanne/kennyBot/issues/113)) ([b215577](https://github.com/nikkibreanne/kennyBot/commit/b215577ca291a41676c7627e08a12f5ce382d3f1))


### Bug Fixes

* **chase:** a show name is not evidence — make liveness the explicit signal ([#107](https://github.com/nikkibreanne/kennyBot/issues/107)) ([fa78132](https://github.com/nikkibreanne/kennyBot/commit/fa781326f9fec55df175521e0da6425a1fe4978c))
* **chase:** discover immediately when the monitor is enabled, not 10 minutes later ([#105](https://github.com/nikkibreanne/kennyBot/issues/105)) ([9096765](https://github.com/nikkibreanne/kennyBot/commit/9096765a767cfdc668e821f41e73adafff65d602))
* **deps:** bump @fastify/busboy ([#111](https://github.com/nikkibreanne/kennyBot/issues/111)) ([13d2de6](https://github.com/nikkibreanne/kennyBot/commit/13d2de6dd0f29581d4a4f1e82e674637c8a4d8ab))
* **deps:** bump the production group across 1 directory with 2 updates ([#108](https://github.com/nikkibreanne/kennyBot/issues/108)) ([7b7fde2](https://github.com/nikkibreanne/kennyBot/commit/7b7fde29834c83dfd7a12b0260e5c0389a3d9666))

## [0.16.1](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.16.0...kennybot-v0.16.1) (2026-09-30)


### Bug Fixes

* **chase:** load .env in the sources loader, and bake CHASE_LOG_DIR into the image ([#103](https://github.com/nikkibreanne/kennyBot/issues/103)) ([e36be83](https://github.com/nikkibreanne/kennyBot/commit/e36be838f06289a70a2afb0d3d69ec464f7706cd))

## [0.16.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.15.0...kennybot-v0.16.0) (2026-09-30)


### Features

* LA chase monitor, plus the OBS, media, Spotify and subathon work from dev ([#99](https://github.com/nikkibreanne/kennyBot/issues/99)) ([5200c43](https://github.com/nikkibreanne/kennyBot/commit/5200c438420c9fffe22b6f2f30af503ac4fced2f))


### Bug Fixes

* **deps:** bump @grpc/grpc-js from 1.14.4 to 1.14.5 ([#100](https://github.com/nikkibreanne/kennyBot/issues/100)) ([e1f5169](https://github.com/nikkibreanne/kennyBot/commit/e1f5169fa5df0787587424c73fd6d212f5929b6f))
* **deps:** bump dotenv from 17.4.2 to 18.0.2 in the production group ([#92](https://github.com/nikkibreanne/kennyBot/issues/92)) ([3f84799](https://github.com/nikkibreanne/kennyBot/commit/3f84799c115835def6c149da230e804d878591f1))
* **deps:** bump firebase-admin ([#82](https://github.com/nikkibreanne/kennyBot/issues/82)) ([d5d2959](https://github.com/nikkibreanne/kennyBot/commit/d5d2959c8620b7977e2625d51f0051ff0bf72a31))
* **deps:** bump the production group with 5 updates ([#90](https://github.com/nikkibreanne/kennyBot/issues/90)) ([559772b](https://github.com/nikkibreanne/kennyBot/commit/559772b5647cb31e18698e31a6f3de0ae3e78665))
* **deps:** bump undici ([#95](https://github.com/nikkibreanne/kennyBot/issues/95)) ([e1c19a4](https://github.com/nikkibreanne/kennyBot/commit/e1c19a4991a202e0c8784301e9cad5b0abcd1526))

## [0.15.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.14.0...kennybot-v0.15.0) (2026-08-26)


### Features

* **raid:** make a season rollover an actual prestige ([#80](https://github.com/nikkibreanne/kennyBot/issues/80)) ([08525d2](https://github.com/nikkibreanne/kennyBot/commit/08525d2e720be4860f6ca5a02d8eaf4b919a153c))

## [0.14.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.13.0...kennybot-v0.14.0) (2026-08-26)


### Features

* **raid:** !season next, and one home for the item catalog ([#78](https://github.com/nikkibreanne/kennyBot/issues/78)) ([707bd89](https://github.com/nikkibreanne/kennyBot/commit/707bd8962c4533136d733bd189a3d3c7f85969a8))

## [0.13.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.12.0...kennybot-v0.13.0) (2026-08-25)


### Features

* **items:** fill every season out to a full rarity pyramid (72 -&gt; 699 items) ([#75](https://github.com/nikkibreanne/kennyBot/issues/75)) ([b6d5088](https://github.com/nikkibreanne/kennyBot/commit/b6d5088e350394682bc09859da575cfb25a94548))
* **raid:** role-lock gear, pay one reward per clear, and say what happened ([#76](https://github.com/nikkibreanne/kennyBot/issues/76)) ([578627d](https://github.com/nikkibreanne/kennyBot/commit/578627dd078403568a44a206e9b55e5a75fe905f))


### Bug Fixes

* **raid:** end seasons at the finale, earn prestige, and fix loot payout ([#74](https://github.com/nikkibreanne/kennyBot/issues/74)) ([50d5a0d](https://github.com/nikkibreanne/kennyBot/commit/50d5a0dc12988736e17ce374b086fb0eb73ba1e4))

## [0.12.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.11.2...kennybot-v0.12.0) (2026-08-15)


### Features

* subathon shadow ledger with an operator CLI ([#70](https://github.com/nikkibreanne/kennyBot/issues/70)) ([eeaaa8b](https://github.com/nikkibreanne/kennyBot/commit/eeaaa8b3c025c0111d9be4e11726c11f39e4114c))

## [0.11.2](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.11.1...kennybot-v0.11.2) (2026-08-10)


### Bug Fixes

* !offer accept silently doing nothing ([#60](https://github.com/nikkibreanne/kennyBot/issues/60)) ([a133ae5](https://github.com/nikkibreanne/kennyBot/commit/a133ae5dede875d378e42ae8d4c218474e5ba701))

## [0.11.1](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.11.0...kennybot-v0.11.1) (2026-08-10)


### Bug Fixes

* a 6-minute timer now gets its 5-minute heads-up ([#57](https://github.com/nikkibreanne/kennyBot/issues/57)) ([720cda5](https://github.com/nikkibreanne/kennyBot/commit/720cda5527bdf6b197ccaa2f13f640d4932d10f7))

## [0.11.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.10.1...kennybot-v0.11.0) (2026-08-10)


### Features

* !reminder — scheduled chat nudges with DB-stored schedules ([#54](https://github.com/nikkibreanne/kennyBot/issues/54)) ([81ac83b](https://github.com/nikkibreanne/kennyBot/commit/81ac83b52de603d2df8f80c089685a1f7c407719))
* !timer — a mod-set stream countdown with heads-ups ([#53](https://github.com/nikkibreanne/kennyBot/issues/53)) ([f2c4b8e](https://github.com/nikkibreanne/kennyBot/commit/f2c4b8e7f20344f361a14ccf24a3a3618d6553d7))

## [0.10.1](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.10.0...kennybot-v0.10.1) (2026-08-04)


### Bug Fixes

* **deps:** omnibus dependency and action bumps (closes 4 alerts) ([#50](https://github.com/nikkibreanne/kennyBot/issues/50)) ([dabd873](https://github.com/nikkibreanne/kennyBot/commit/dabd87364b05ffe66fd2d5c0426d05ed2710d7c9))

## [0.10.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.9.0...kennybot-v0.10.0) (2026-08-04)


### Features

* !fact &lt;n&gt; returns the fact numbered n on the /info/ page ([#39](https://github.com/nikkibreanne/kennyBot/issues/39)) ([930ff5c](https://github.com/nikkibreanne/kennyBot/commit/930ff5c846b066b687f1049dcadc3b2f91db866e))

## [0.9.0](https://github.com/nikkibreanne/kennyBot/compare/kennybot-v0.8.0...kennybot-v0.9.0) (2026-07-31)


### Features

* vertical (9:16) capture on !clip, and a runtime-switchable clip mode ([#35](https://github.com/nikkibreanne/kennyBot/issues/35)) ([cd93ed0](https://github.com/nikkibreanne/kennyBot/commit/cd93ed0bde048f2a01c22f22a5d7ab45c183116e))


### Bug Fixes

* docs cleanup and correct the clip-workflow docs ([#33](https://github.com/nikkibreanne/kennyBot/issues/33)) ([ead29f2](https://github.com/nikkibreanne/kennyBot/commit/ead29f20470f0284c856e5dbdfba63b3d0ffa1ce))
