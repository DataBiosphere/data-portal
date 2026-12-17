# Changelog

## [2.18.0](https://github.com/DataBiosphere/data-portal/compare/v2.17.1...v2.18.0) (2026-12-17)


### Features

* read the Tier 1 dictionary from `hca-metadata-schema` and show examples as a list ([#3518](https://github.com/DataBiosphere/data-portal/issues/3518)) ([0a07d7a](https://github.com/DataBiosphere/data-portal/commit/0a07d7a805d01540be67156d7f30bf11ec9967f9)), closes [#3263](https://github.com/DataBiosphere/data-portal/issues/3263) [#3309](https://github.com/DataBiosphere/data-portal/issues/3309)
* read the Tier 2 data dictionary from `hca-metadata-schema` 0.4.1 ([#3520](https://github.com/DataBiosphere/data-portal/issues/3520)) ([659266a](https://github.com/DataBiosphere/data-portal/commit/659266aff192e833f7a39cc244197fad26858f9d))
* show each metadata dictionary field as a compact row with a side panel ([#3516](https://github.com/DataBiosphere/data-portal/issues/3516)) ([c799144](https://github.com/DataBiosphere/data-portal/commit/c799144532da1597160c4ae7ef116d8a1b5d972b))
* show every bionetwork's Tier 2 fields from `hca-metadata-schema` 0.5.0 ([#3521](https://github.com/DataBiosphere/data-portal/issues/3521)) ([4251b88](https://github.com/DataBiosphere/data-portal/commit/4251b8888d0eaafea853469b9738e2106731661e)), closes [#3519](https://github.com/DataBiosphere/data-portal/issues/3519)


### Bug Fixes

* clear the `glob` alert with scoped overrides on jest 30 ([#3477](https://github.com/DataBiosphere/data-portal/issues/3477)) ([#3504](https://github.com/DataBiosphere/data-portal/issues/3504)) ([fa50eb4](https://github.com/DataBiosphere/data-portal/commit/fa50eb414ca1c873e9436161aa02baa2af29830c))
* move the analytics report to `analytics-6.1.2` to fix its downloads chart ([#3489](https://github.com/DataBiosphere/data-portal/issues/3489)) ([#3491](https://github.com/DataBiosphere/data-portal/issues/3491)) ([533155a](https://github.com/DataBiosphere/data-portal/commit/533155ac47161e0822510389bac029381cce9e9c))
* move the analytics report to `analytics-6.1.3` to list each outbound link once ([#3505](https://github.com/DataBiosphere/data-portal/issues/3505)) ([#3506](https://github.com/DataBiosphere/data-portal/issues/3506)) ([d97db99](https://github.com/DataBiosphere/data-portal/commit/d97db999024b7b675f7fadcf06ef79e2539ef541))
* override `minimatch` 10 to 11.0.1 or later for GHSA-g3hv-75wg-m249 ([#3330](https://github.com/DataBiosphere/data-portal/issues/3330)) ([f1262f1](https://github.com/DataBiosphere/data-portal/commit/f1262f19c7cd73d7185203acd0d55ff46f8f5c33))
* show corrected Tier 1 field text and Title Case Tier 2 titles from `hca-metadata-schema` 0.5.1 ([#3529](https://github.com/DataBiosphere/data-portal/issues/3529)) ([5b525cf](https://github.com/DataBiosphere/data-portal/commit/5b525cf986b714dd6f81f55d80cc31b411670f6c)), closes [#3528](https://github.com/DataBiosphere/data-portal/issues/3528)
* unify Tier 2 blood test titles and split joined words with `hca-metadata-schema` 0.5.2 ([#3531](https://github.com/DataBiosphere/data-portal/issues/3531)) ([8aaeebf](https://github.com/DataBiosphere/data-portal/commit/8aaeebff7c3c6d6edc6024a31a4d578b91639588)), closes [#3530](https://github.com/DataBiosphere/data-portal/issues/3530)


### Chores

* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#3475](https://github.com/DataBiosphere/data-portal/issues/3475)) ([598a48a](https://github.com/DataBiosphere/data-portal/commit/598a48ae05372ca0ad4078511abcbf7573c97c6e))
* **deps-dev:** bump diff-cover from 11.0.1 to 11.0.4 ([#3344](https://github.com/DataBiosphere/data-portal/issues/3344)) ([dafc5f5](https://github.com/DataBiosphere/data-portal/commit/dafc5f5ae3b9b9b203a8d9dffcc0d4dc03773086))
* **deps:** bump @tanstack/react-query from 5.108.3 to 5.108.4 ([#3465](https://github.com/DataBiosphere/data-portal/issues/3465)) ([e1e0568](https://github.com/DataBiosphere/data-portal/commit/e1e056857488e47ecf16b64c022a53fe0bccd34d))
* **deps:** bump actions/checkout from 7.0.0 to 7.0.1 ([#3340](https://github.com/DataBiosphere/data-portal/issues/3340)) ([de2a8da](https://github.com/DataBiosphere/data-portal/commit/de2a8da0cae8589b2f9c49f6811dd4949a23009d))
* **deps:** bump actions/deploy-pages from 5.0.0 to 5.0.1 ([#3342](https://github.com/DataBiosphere/data-portal/issues/3342)) ([9d10fdf](https://github.com/DataBiosphere/data-portal/commit/9d10fdf7b98e1392894e4cf801b08f4801710044))
* **deps:** bump actions/setup-node from 7.0.0 to 7.1.0 ([#3341](https://github.com/DataBiosphere/data-portal/issues/3341)) ([29b6e35](https://github.com/DataBiosphere/data-portal/commit/29b6e357a10ffe7f1320ecfd50a8e9f18802d108))
* **deps:** bump astral-sh/setup-uv from 10.3.3 to 10.4.0 ([#3339](https://github.com/DataBiosphere/data-portal/issues/3339)) ([940997d](https://github.com/DataBiosphere/data-portal/commit/940997de2d4b082fc840d0b71aa997e42cd7db75))
* move the analytics report to `analytics-6.1.0` and November 2026 ([#3476](https://github.com/DataBiosphere/data-portal/issues/3476)) ([#3488](https://github.com/DataBiosphere/data-portal/issues/3488)) ([da2971d](https://github.com/DataBiosphere/data-portal/commit/da2971d6c456aab9a60bee5601016af3d92374fe))
* override `minimatch` 10 to 11.0.1 or later for GHSA-g3hv-75wg-m249 ([#3330](https://github.com/DataBiosphere/data-portal/issues/3330)) ([#3472](https://github.com/DataBiosphere/data-portal/issues/3472)) ([f1262f1](https://github.com/DataBiosphere/data-portal/commit/f1262f19c7cd73d7185203acd0d55ff46f8f5c33))
* raise the `react` and `@types/react` ranges to match `react-dom` 19.3 ([#3460](https://github.com/DataBiosphere/data-portal/issues/3460)) ([#3487](https://github.com/DataBiosphere/data-portal/issues/3487)) ([c64d16a](https://github.com/DataBiosphere/data-portal/commit/c64d16a71f476e6f734e6954e3629252b294328e))
* replace `esrun` with `tsx` ([#3455](https://github.com/DataBiosphere/data-portal/issues/3455)) ([#3482](https://github.com/DataBiosphere/data-portal/issues/3482)) ([3ee39be](https://github.com/DataBiosphere/data-portal/commit/3ee39be873d84e41d122ff2adf711c64d35372e1))
* upgrade findable-ui to v64 ([#3473](https://github.com/DataBiosphere/data-portal/issues/3473)) ([#3485](https://github.com/DataBiosphere/data-portal/issues/3485)) ([6a13612](https://github.com/DataBiosphere/data-portal/commit/6a13612affc91359cefca60725cb0edac26bc508))
* upgrade findable-ui to v65 and MUI 9 ([#3507](https://github.com/DataBiosphere/data-portal/issues/3507)) ([#3508](https://github.com/DataBiosphere/data-portal/issues/3508)) ([694ab17](https://github.com/DataBiosphere/data-portal/commit/694ab174bb067c448a7074f94ff4ce3a96ba3566))


### Build System

* make analytics a uv project ([#3481](https://github.com/DataBiosphere/data-portal/issues/3481)) ([#3484](https://github.com/DataBiosphere/data-portal/issues/3484)) ([e5e03ef](https://github.com/DataBiosphere/data-portal/commit/e5e03ef8502dd7d8381e8248d8ea39aa7f45acfd))
* move to Node 26 ([#3503](https://github.com/DataBiosphere/data-portal/issues/3503)) ([#3509](https://github.com/DataBiosphere/data-portal/issues/3509)) ([1119841](https://github.com/DataBiosphere/data-portal/commit/11198410f6a909f40633967fe7456652456723c2))
* re-lock the analytics requirements from `requirements.in` and check the install in CI ([#3478](https://github.com/DataBiosphere/data-portal/issues/3478)) ([f8c0c18](https://github.com/DataBiosphere/data-portal/commit/f8c0c1885db736325ecf9a1ce2e088970e5589f1))


### Continuous Integration

* stop setting a default assignee on Dependabot pull requests ([#3461](https://github.com/DataBiosphere/data-portal/issues/3461)) ([2093d01](https://github.com/DataBiosphere/data-portal/commit/2093d015bd1af2e2637ef1ff6616d2511b90a51c))
* stop setting a default assignee on Dependabot pull requests ([#3462](https://github.com/DataBiosphere/data-portal/issues/3462)) ([2093d01](https://github.com/DataBiosphere/data-portal/commit/2093d015bd1af2e2637ef1ff6616d2511b90a51c))

## [2.17.1](https://github.com/DataBiosphere/data-portal/compare/v2.17.0...v2.17.1) (2026-11-30)


### Chores

* **deps-dev:** bump eslint-config-next from 16.4.5 to 16.4.6 ([#3348](https://github.com/DataBiosphere/data-portal/issues/3348)) ([b052d92](https://github.com/DataBiosphere/data-portal/commit/b052d9283d6e99778793734c2b6ec9e5796b121e))
* **deps:** bump @mui/material-nextjs from 9.1.1 to 9.5.0 ([#3355](https://github.com/DataBiosphere/data-portal/issues/3355)) ([b3dd3bd](https://github.com/DataBiosphere/data-portal/commit/b3dd3bd2def3bd3ac9f6e81e6f27587e71f8f620))
* **deps:** bump @next/mdx from 16.4.5 to 16.4.6 ([#3368](https://github.com/DataBiosphere/data-portal/issues/3368)) ([6f1b7bc](https://github.com/DataBiosphere/data-portal/commit/6f1b7bcd3d357f83fdcb7304f78825d8511d2220))
* **deps:** bump @tanstack/react-query from 5.105.3 to 5.108.3 ([#3382](https://github.com/DataBiosphere/data-portal/issues/3382)) ([6457da5](https://github.com/DataBiosphere/data-portal/commit/6457da5b19274ecf1d17f44a9ffdee0dd10bc699))
* **deps:** bump @tanstack/react-virtual from 3.14.2 to 3.14.28 ([#3378](https://github.com/DataBiosphere/data-portal/issues/3378)) ([6801ce2](https://github.com/DataBiosphere/data-portal/commit/6801ce2c23836ee419381f376fd4f6452317f785))
* **deps:** bump next from 16.4.5 to 16.4.6 ([#3362](https://github.com/DataBiosphere/data-portal/issues/3362)) ([b52936c](https://github.com/DataBiosphere/data-portal/commit/b52936c6b9bb7a7e30d3ccb5f2f94ac737b13501))
* **deps:** bump react-dom and @types/react-dom ([#3367](https://github.com/DataBiosphere/data-portal/issues/3367)) ([5e0ee03](https://github.com/DataBiosphere/data-portal/commit/5e0ee03bad7bb9bb5a36a5f8313eaf3628aed550))
* upgrade findable-ui to v63 and move buttons to its new `outlined` `secondary` Button ([#3314](https://github.com/DataBiosphere/data-portal/issues/3314)) ([#3317](https://github.com/DataBiosphere/data-portal/issues/3317)) ([9d2caec](https://github.com/DataBiosphere/data-portal/commit/9d2caecaab9e63539650762ee076b6c2f8cad81d))


### Performance Improvements

* regenerate the analytics site to pick up non-blocking chart.js and font loading ([#3307](https://github.com/DataBiosphere/data-portal/issues/3307)) ([b696f3b](https://github.com/DataBiosphere/data-portal/commit/b696f3b1440b308efa6f504099f34b5593317783))
* regenerate the analytics site to pick up non-blocking Chart.js and font loading ([#3307](https://github.com/DataBiosphere/data-portal/issues/3307)) ([#3310](https://github.com/DataBiosphere/data-portal/issues/3310)) ([b696f3b](https://github.com/DataBiosphere/data-portal/commit/b696f3b1440b308efa6f504099f34b5593317783))


### Tests

* add Jest unit test capability, modelled on hca-atlas-tracker ([#3190](https://github.com/DataBiosphere/data-portal/issues/3190)) ([#3320](https://github.com/DataBiosphere/data-portal/issues/3320)) ([677e9f2](https://github.com/DataBiosphere/data-portal/commit/677e9f27f1dec502dd1359d8297c30b228565ce3))
* cover the `next`, `@mui/material-nextjs` and `react-dom` uses Dependabot bumps touch ([#3459](https://github.com/DataBiosphere/data-portal/issues/3459)) ([2862f4d](https://github.com/DataBiosphere/data-portal/commit/2862f4db65bb1a7c27e4dce73044b788f6d2ef06))


### Continuous Integration

* cover every ecosystem in Dependabot version updates, monthly with a cooldown ([#3338](https://github.com/DataBiosphere/data-portal/issues/3338)) ([233f2cc](https://github.com/DataBiosphere/data-portal/commit/233f2cc1f101b1ce0de9fac4b94554a82544ba18))
* measure Jest coverage with floors and gate changed lines with diff-cover ([#3327](https://github.com/DataBiosphere/data-portal/issues/3327)) ([#3328](https://github.com/DataBiosphere/data-portal/issues/3328)) ([4baec64](https://github.com/DataBiosphere/data-portal/commit/4baec64798b31e2e6df1963f9bb7b71833f026ac))
* run Jest on every PR and align `run-checks.yml` with the tracker ([#3191](https://github.com/DataBiosphere/data-portal/issues/3191)) ([#3326](https://github.com/DataBiosphere/data-portal/issues/3326)) ([8e091fe](https://github.com/DataBiosphere/data-portal/commit/8e091febddba31ae47bf536d2b9e01936a9e0858)), closes [#3173](https://github.com/DataBiosphere/data-portal/issues/3173)

## [2.17.0](https://github.com/DataBiosphere/data-portal/compare/v2.16.0...v2.17.0) (2026-11-04)


### Features

* expand a data dictionary row when the page opens at its anchor ([#3280](https://github.com/DataBiosphere/data-portal/issues/3280)) ([#3289](https://github.com/DataBiosphere/data-portal/issues/3289)) ([07371c3](https://github.com/DataBiosphere/data-portal/commit/07371c3040d8aa3ef1b98e64f9ce93532212620c))
* move the floating support button into a help & documentation header menu ([#3302](https://github.com/DataBiosphere/data-portal/issues/3302)) ([#3303](https://github.com/DataBiosphere/data-portal/issues/3303)) ([4525944](https://github.com/DataBiosphere/data-portal/commit/4525944b2db9076faeb7d9ab3fde2d02abad5972))
* offer the tier 1 metadata dictionary as a downloadable spreadsheet ([#3261](https://github.com/DataBiosphere/data-portal/issues/3261)) ([#3279](https://github.com/DataBiosphere/data-portal/issues/3279)) ([9823e79](https://github.com/DataBiosphere/data-portal/commit/9823e79eefcd8887dc27cf445ebca89f3b276b85))
* show the bionetwork count on requirement chips, with the networks in a tooltip [#3286](https://github.com/DataBiosphere/data-portal/issues/3286) ([#3287](https://github.com/DataBiosphere/data-portal/issues/3287)) ([f6f4bb4](https://github.com/DataBiosphere/data-portal/commit/f6f4bb4f125068eb889f604a31210ba6daa6c855))


### Bug Fixes

* analytics page: render the header logo in html and load the released stylesheet ([#3285](https://github.com/DataBiosphere/data-portal/issues/3285)) ([#3294](https://github.com/DataBiosphere/data-portal/issues/3294)) ([43350f0](https://github.com/DataBiosphere/data-portal/commit/43350f072c99e033d6d935c490ea3ecdc2972522))


### Chores

* remove the unused supportrequest re-export from components/index.tsx ([#3298](https://github.com/DataBiosphere/data-portal/issues/3298)) ([#3299](https://github.com/DataBiosphere/data-portal/issues/3299)) ([4fde323](https://github.com/DataBiosphere/data-portal/commit/4fde3231660929ec19ee8d924d14cdabcdd0758e))
* upgrade findable-ui to latest (v58.0.0) ([#3290](https://github.com/DataBiosphere/data-portal/issues/3290)) ([#3291](https://github.com/DataBiosphere/data-portal/issues/3291)) ([9de4864](https://github.com/DataBiosphere/data-portal/commit/9de4864ebee9c7796138b8bcb9854684a4d25445))
* upgrade findable-ui to latest (v60.0.0), bump next to 16.4.5 and run npm audit fix ([#3304](https://github.com/DataBiosphere/data-portal/issues/3304)) ([#3305](https://github.com/DataBiosphere/data-portal/issues/3305)) ([eaef134](https://github.com/DataBiosphere/data-portal/commit/eaef1340b8c5b08c8657f8de48ed051734ba72a4))


### Code Refactoring

* remove the components/index.tsx barrel and import components directly ([#3300](https://github.com/DataBiosphere/data-portal/issues/3300)) ([#3301](https://github.com/DataBiosphere/data-portal/issues/3301)) ([3bc288b](https://github.com/DataBiosphere/data-portal/commit/3bc288bc3b7d23d0e06f4f8939aa9c9e68dc5535))

## [2.16.0](https://github.com/DataBiosphere/data-portal/compare/v2.15.1...v2.16.0) (2026-10-21)


### Features

* add cell type guidance to the tier 1 metadata dictionary [#3260](https://github.com/DataBiosphere/data-portal/issues/3260) ([#3278](https://github.com/DataBiosphere/data-portal/issues/3278)) ([aed9013](https://github.com/DataBiosphere/data-portal/commit/aed90130b046880e85b9dd214dadcb8f96599e7b))


### Bug Fixes

* show bionetwork scope on tier 1 required chips and update scoped fields [#3259](https://github.com/DataBiosphere/data-portal/issues/3259) ([#3277](https://github.com/DataBiosphere/data-portal/issues/3277)) ([43bebf5](https://github.com/DataBiosphere/data-portal/commit/43bebf56cfd8e6e681ef5673ca0cfc7f21674308))


### Code Refactoring

* the non-tracker atlas overview page fetches azul projects it never renders ([#3249](https://github.com/DataBiosphere/data-portal/issues/3249)) ([#3271](https://github.com/DataBiosphere/data-portal/issues/3271)) ([9b02100](https://github.com/DataBiosphere/data-portal/commit/9b02100994512db15b5d872fbd3d5777af379ec1))
* the source studies page ships the full azul project response for every row ([#3274](https://github.com/DataBiosphere/data-portal/issues/3274)) ([#3276](https://github.com/DataBiosphere/data-portal/issues/3276)) ([25e0ff3](https://github.com/DataBiosphere/data-portal/commit/25e0ff3643baf02996692bebc04833c31585ad27))

## [2.15.1](https://github.com/DataBiosphere/data-portal/compare/v2.15.0...v2.15.1) (2026-10-20)


### Bug Fixes

* a failed published-atlases fetch can half-generate a tracker atlas and still exit 0 ([#3203](https://github.com/DataBiosphere/data-portal/issues/3203)) ([#3239](https://github.com/DataBiosphere/data-portal/issues/3239)) ([ebc6f7d](https://github.com/DataBiosphere/data-portal/commit/ebc6f7de7622b159221fb7926f64f264bd4a19ea))
* cap the azul projects page size at 50 and paginate atlas project fetches ([#3234](https://github.com/DataBiosphere/data-portal/issues/3234)) ([#3235](https://github.com/DataBiosphere/data-portal/issues/3235)) ([165c3be](https://github.com/DataBiosphere/data-portal/commit/165c3be372b8da720d04b1c1da5ad3f0df0883d6))
* column filters cause a hydration error below 1024px ([#3254](https://github.com/DataBiosphere/data-portal/issues/3254)) ([#3255](https://github.com/DataBiosphere/data-portal/issues/3255)) ([eda6301](https://github.com/DataBiosphere/data-portal/commit/eda63017755c79efa9088c1553fba46a475238bc))
* external datasets are dropped from the atlas datasets tab when it has no hca datasets ([#3236](https://github.com/DataBiosphere/data-portal/issues/3236)) ([#3241](https://github.com/DataBiosphere/data-portal/issues/3241)) ([5059052](https://github.com/DataBiosphere/data-portal/commit/50590526574b619ebb8dc1b28f75f1dd0856883e))
* give this repo's icon-only buttons an accessible name ([#3252](https://github.com/DataBiosphere/data-portal/issues/3252)) ([#3257](https://github.com/DataBiosphere/data-portal/issues/3257)) ([e2b8e22](https://github.com/DataBiosphere/data-portal/commit/e2b8e2299baa65d1636d612fe165d2780a53a020))
* make icon marks decorative and announce links that open a new tab ([#3212](https://github.com/DataBiosphere/data-portal/issues/3212)) ([#3225](https://github.com/DataBiosphere/data-portal/issues/3225)) ([a781a51](https://github.com/DataBiosphere/data-portal/commit/a781a5105536eb3439eb19e4e907b3e86a923708))
* update contributing page data platforms figure to name hca atlas tracker ([#3262](https://github.com/DataBiosphere/data-portal/issues/3262)) ([#3265](https://github.com/DataBiosphere/data-portal/issues/3265)) ([b1c718f](https://github.com/DataBiosphere/data-portal/commit/b1c718fd294362cf5dcbe4460b7166cc30c45bf9))


### Chores

* upgrade findable-ui to latest (v57.1.0) ([#3267](https://github.com/DataBiosphere/data-portal/issues/3267)) ([#3268](https://github.com/DataBiosphere/data-portal/issues/3268)) ([f7b8ac7](https://github.com/DataBiosphere/data-portal/commit/f7b8ac77f74f84317c63c1978737777b07add3f2))
* upgrade findable-ui to latest (v57) ([#3251](https://github.com/DataBiosphere/data-portal/issues/3251)) ([#3253](https://github.com/DataBiosphere/data-portal/issues/3253)) ([883744a](https://github.com/DataBiosphere/data-portal/commit/883744a5e2045fba444c4e0fff9fb3609af25c62))


### Code Refactoring

* build site config branding and icons as jsx, not eager calls ([#3217](https://github.com/DataBiosphere/data-portal/issues/3217)) ([#3231](https://github.com/DataBiosphere/data-portal/issues/3231)) ([10af2f2](https://github.com/DataBiosphere/data-portal/commit/10af2f20cad539bedf3966bd314d0a05a8668a12))
* extract the source study citation into its own component ([#3218](https://github.com/DataBiosphere/data-portal/issues/3218)) ([#3224](https://github.com/DataBiosphere/data-portal/issues/3224)) ([31003d8](https://github.com/DataBiosphere/data-portal/commit/31003d8ed4b893c7cf39cb61c843104d1ac24a27))
* import buttonprops from mui in the buttonoutline wrapper ([#3266](https://github.com/DataBiosphere/data-portal/issues/3266)) ([#3270](https://github.com/DataBiosphere/data-portal/issues/3270)) ([9cb4565](https://github.com/DataBiosphere/data-portal/commit/9cb45657e65a9084f465e32a731cc800b905747b))
* introduce an @ path alias to replace deep relative imports, enforced with eslint ([#3210](https://github.com/DataBiosphere/data-portal/issues/3210)) ([#3240](https://github.com/DataBiosphere/data-portal/issues/3240)) ([19bc93f](https://github.com/DataBiosphere/data-portal/commit/19bc93fa5b7f1c23d1d42b95aaa294c1f179f1e7))
* require versionedfilename on tracker-built dataset assets ([#3207](https://github.com/DataBiosphere/data-portal/issues/3207)) ([#3233](https://github.com/DataBiosphere/data-portal/issues/3233)) ([8ec7636](https://github.com/DataBiosphere/data-portal/commit/8ec76360df00f70851d85f07b728243dd941f36c))
* the atlas overview page fetches source datasets and studies it never renders ([#3205](https://github.com/DataBiosphere/data-portal/issues/3205)) ([#3232](https://github.com/DataBiosphere/data-portal/issues/3232)) ([2dd32f6](https://github.com/DataBiosphere/data-portal/commit/2dd32f6a2a2871e75a5dd6dd7f3c551747e83859))

## [2.15.0](https://github.com/DataBiosphere/data-portal/compare/v2.14.1...v2.15.0) (2026-09-10)


### Features

* add breast atlas v1 (ihbca v1) to hca data portal ([#3149](https://github.com/DataBiosphere/data-portal/issues/3149)) ([#3150](https://github.com/DataBiosphere/data-portal/issues/3150)) ([bb08117](https://github.com/DataBiosphere/data-portal/commit/bb08117e8161aa427d3d9ec71df7a94af0ad3dbf))
* add liver atlas v1.0 to hca data portal ([#3175](https://github.com/DataBiosphere/data-portal/issues/3175)) ([#3178](https://github.com/DataBiosphere/data-portal/issues/3178)) ([d8b59ae](https://github.com/DataBiosphere/data-portal/commit/d8b59ae5cb83efdbbf8dc7f8209ba0dc8de3a487))
* atlas pages: add cap (cell annotation platform) link at the atlas level, sourced from the atlas tracker api ([#3179](https://github.com/DataBiosphere/data-portal/issues/3179)) ([#3182](https://github.com/DataBiosphere/data-portal/issues/3182)) ([16e6ab6](https://github.com/DataBiosphere/data-portal/commit/16e6ab6a80203e2d47a0d276df29d98d37339ad1))
* atlas pages: remove the source studies tab from tracker-sourced atlases ([#3194](https://github.com/DataBiosphere/data-portal/issues/3194)) ([#3201](https://github.com/DataBiosphere/data-portal/issues/3201)) ([fbabaf8](https://github.com/DataBiosphere/data-portal/commit/fbabaf8e5fe834c00e4586c3964e7170eeeb912f))
* atlas pages: serve tracker-sourced atlases at /source-datasets ([#3198](https://github.com/DataBiosphere/data-portal/issues/3198)) ([#3204](https://github.com/DataBiosphere/data-portal/issues/3204)) ([120e162](https://github.com/DataBiosphere/data-portal/commit/120e1624b4824f2f8685e6010367b18a3f48a8d2))
* atlas source datasets table: add a primary data column linking to the hca explorer ([#3199](https://github.com/DataBiosphere/data-portal/issues/3199)) ([#3214](https://github.com/DataBiosphere/data-portal/issues/3214)) ([f0a6943](https://github.com/DataBiosphere/data-portal/commit/f0a6943eecf90692d21cb662f3168524fc3c0545))
* atlas source datasets table: add an external-link icon to the source study citation ([#3196](https://github.com/DataBiosphere/data-portal/issues/3196)) ([#3209](https://github.com/DataBiosphere/data-portal/issues/3209)) ([3d0b527](https://github.com/DataBiosphere/data-portal/commit/3d0b5276295198d5a5770a98a2f1a8366f26c29a))
* atlas source datasets table: filter by journal and reference author ([#3197](https://github.com/DataBiosphere/data-portal/issues/3197)) ([#3202](https://github.com/DataBiosphere/data-portal/issues/3202)) ([e9fd160](https://github.com/DataBiosphere/data-portal/commit/e9fd160118f9f5e23d0b38cb701b0f0592327aa5))
* atlas source datasets table: stack file name over source study in one pinned column ([#3195](https://github.com/DataBiosphere/data-portal/issues/3195)) ([#3208](https://github.com/DataBiosphere/data-portal/issues/3208)) ([3245e39](https://github.com/DataBiosphere/data-portal/commit/3245e3995a3aebef82a389a09a4f685bf8fa9445))
* re-enable gut atlas v1.0 in hca data portal (undo [#3101](https://github.com/DataBiosphere/data-portal/issues/3101) hiding) ([#3176](https://github.com/DataBiosphere/data-portal/issues/3176)) ([#3177](https://github.com/DataBiosphere/data-portal/issues/3177)) ([b089957](https://github.com/DataBiosphere/data-portal/commit/b089957465f2452febb29a88b03c5e4ff9a376ae))
* searchview: encode pagination index in url query string ([#3088](https://github.com/DataBiosphere/data-portal/issues/3088)) ([#3110](https://github.com/DataBiosphere/data-portal/issues/3110)) ([f2689cd](https://github.com/DataBiosphere/data-portal/commit/f2689cdd355a5375fee5bab86832aec9dfd1436c))


### Bug Fixes

* point the breast atlas code link at the current ihbca repo ([#3221](https://github.com/DataBiosphere/data-portal/issues/3221)) ([#3222](https://github.com/DataBiosphere/data-portal/issues/3222)) ([c6c2521](https://github.com/DataBiosphere/data-portal/commit/c6c2521bbfdf8d99b8708de7e3d44dd0f9a65d71))


### Content

* update gut v1.0 atlas content from the revised atlas onboarding questionnaire ([#3180](https://github.com/DataBiosphere/data-portal/issues/3180)) ([#3181](https://github.com/DataBiosphere/data-portal/issues/3181)) ([c7b0f8b](https://github.com/DataBiosphere/data-portal/commit/c7b0f8bac91e758a5a4fa841871f9a703c1f5008))


### Code Refactoring

* align the breast atlas path and content folder with the other atlases ([#3220](https://github.com/DataBiosphere/data-portal/issues/3220)) ([#3223](https://github.com/DataBiosphere/data-portal/issues/3223)) ([ee3e8ab](https://github.com/DataBiosphere/data-portal/commit/ee3e8ab292f3d5e61b32363e13785068f4582a02))
* derive the tracker -r&lt;revision&gt; file name from one shared helper ([#3200](https://github.com/DataBiosphere/data-portal/issues/3200)) ([#3206](https://github.com/DataBiosphere/data-portal/issues/3206)) ([4ce9232](https://github.com/DataBiosphere/data-portal/commit/4ce923256b2dd84be241919b4722479a7f4e3764))
* render viewmodelbuilders cells as elements ([#3211](https://github.com/DataBiosphere/data-portal/issues/3211)) ([#3216](https://github.com/DataBiosphere/data-portal/issues/3216)) ([d25c95c](https://github.com/DataBiosphere/data-portal/commit/d25c95c5cfbf0bfef0c8c6ac3d1e0d61c1049941))
* split the citation once in filenamecell ([#3196](https://github.com/DataBiosphere/data-portal/issues/3196)) ([#3213](https://github.com/DataBiosphere/data-portal/issues/3213)) ([763de99](https://github.com/DataBiosphere/data-portal/commit/763de99e6690ba59ce94c41425a111c6b20eee28))


### Continuous Integration

* group dependabot updates into monthly PRs [#3143](https://github.com/DataBiosphere/data-portal/issues/3143) ([#3144](https://github.com/DataBiosphere/data-portal/issues/3144)) ([51e4ba1](https://github.com/DataBiosphere/data-portal/commit/51e4ba11ed9a081bbccef60b29b0bf7ddcc69a28))
* pin github actions by commit sha at current versions ([#3153](https://github.com/DataBiosphere/data-portal/issues/3153)) ([fb9cc38](https://github.com/DataBiosphere/data-portal/commit/fb9cc387664332950dd6f2a892d14406516ca6a1))
* pin github actions by commit sha at current versions ([#3154](https://github.com/DataBiosphere/data-portal/issues/3154)) ([fb9cc38](https://github.com/DataBiosphere/data-portal/commit/fb9cc387664332950dd6f2a892d14406516ca6a1))
* stop assigning Dependabot PRs to NoopDog ([#3170](https://github.com/DataBiosphere/data-portal/issues/3170)) ([e72d35e](https://github.com/DataBiosphere/data-portal/commit/e72d35e88957adfbc1a236cd0455fb2b7d566f97)), closes [#3169](https://github.com/DataBiosphere/data-portal/issues/3169)
* upgrade release-please-action from v4 to v5 ([#3151](https://github.com/DataBiosphere/data-portal/issues/3151)) ([5e1ac42](https://github.com/DataBiosphere/data-portal/commit/5e1ac428e9af19bd087e2ccc78c1abe3e5f4cef2))
* upgrade release-please-action from v4 to v5 ([#3152](https://github.com/DataBiosphere/data-portal/issues/3152)) ([5e1ac42](https://github.com/DataBiosphere/data-portal/commit/5e1ac428e9af19bd087e2ccc78c1abe3e5f4cef2))

## [2.14.1](https://github.com/DataBiosphere/data-portal/compare/v2.14.0...v2.14.1) (2026-07-01)


### Bug Fixes

* update help email to data-wrangler-team@humancellatlas.org ([#3128](https://github.com/DataBiosphere/data-portal/issues/3128)) ([0931496](https://github.com/DataBiosphere/data-portal/commit/09314966d866cc54e68b5c7ac94b7972e320e003))
* update help email to data-wrangler-team@humancellatlas.org [#3127](https://github.com/DataBiosphere/data-portal/issues/3127) ([0931496](https://github.com/DataBiosphere/data-portal/commit/09314966d866cc54e68b5c7ac94b7972e320e003))

## [2.14.0](https://github.com/DataBiosphere/data-portal/compare/v2.13.0...v2.14.0) (2026-07-01)


### Features

* sanitize crossref-fetched publication titles in complete-biccn-publications script ([#3089](https://github.com/DataBiosphere/data-portal/issues/3089)) ([#3107](https://github.com/DataBiosphere/data-portal/issues/3107)) ([a6e7acb](https://github.com/DataBiosphere/data-portal/commit/a6e7acbb8d484453a320409064d7b6d24d5b7451))


### Bug Fixes

* source Node version from .nvmrc in cc-data and cgl-data build scripts ([#3109](https://github.com/DataBiosphere/data-portal/issues/3109)) ([95b5224](https://github.com/DataBiosphere/data-portal/commit/95b5224caadc23d72ecc849c2df88b4eff63d097))
* update contact emails, rename constant, and replace Zendesk FAB with help page link ([#3105](https://github.com/DataBiosphere/data-portal/issues/3105)) ([f9bcc95](https://github.com/DataBiosphere/data-portal/commit/f9bcc95b0c617ee638c96cc9ab5c4cc69a01a1c3))


### Chores

* upgrade to next.js 16 + new findable-ui major (phase 2 from findable-ui[#952](https://github.com/DataBiosphere/data-portal/issues/952)) ([#3087](https://github.com/DataBiosphere/data-portal/issues/3087)) ([#3090](https://github.com/DataBiosphere/data-portal/issues/3090)) ([0c42a71](https://github.com/DataBiosphere/data-portal/commit/0c42a718fcdd90dfec9ca34d1f24c0cf5dc5e099))

## [2.13.0](https://github.com/DataBiosphere/data-portal/compare/v2.12.0...v2.13.0) (2026-06-26)


### Features

* add atlas pageview and download metrics to analytics page ([#3071](https://github.com/DataBiosphere/data-portal/issues/3071)) ([e13d81f](https://github.com/DataBiosphere/data-portal/commit/e13d81f32df7a898ab88de1dc74d771e9e70d1bf))
* add bot traffic filtering and engaged sessions metric ([#3073](https://github.com/DataBiosphere/data-portal/issues/3073)) ([35c7ccf](https://github.com/DataBiosphere/data-portal/commit/35c7ccf13c36ad0dead5f2ec9b94eb48eebeec52))
* add gut atlas v1.0 to hca data portal ([#2936](https://github.com/DataBiosphere/data-portal/issues/2936)) ([#2956](https://github.com/DataBiosphere/data-portal/issues/2956)) ([56cf597](https://github.com/DataBiosphere/data-portal/commit/56cf5971fbcb74737363c91ff17460a6c9a63a3c))
* atlas datasets page: filter by integrated object (filter-only, no column) ([#3083](https://github.com/DataBiosphere/data-portal/issues/3083)) ([#3085](https://github.com/DataBiosphere/data-portal/issues/3085)) ([e4fe4dd](https://github.com/DataBiosphere/data-portal/commit/e4fe4ddf283377c789164f386a2aac241ab456ba))
* gut v1.0 atlas cleanup: source studies / source datasets table columns + filters ([#3074](https://github.com/DataBiosphere/data-portal/issues/3074)) ([#3077](https://github.com/DataBiosphere/data-portal/issues/3077)) ([e0dddc7](https://github.com/DataBiosphere/data-portal/commit/e0dddc7ff557928adbf0f76d789569529bc57ee6))
* gut v1.0 atlas overview: text cleanup + hyperlink integration lead emails ([#3075](https://github.com/DataBiosphere/data-portal/issues/3075)) ([#3078](https://github.com/DataBiosphere/data-portal/issues/3078)) ([1ea0b78](https://github.com/DataBiosphere/data-portal/commit/1ea0b78b5cef809bc7e642dee556d55045e57276))
* rename non-tracker tab to source studies + tab definitions ([#3076](https://github.com/DataBiosphere/data-portal/issues/3076)) ([#3079](https://github.com/DataBiosphere/data-portal/issues/3079)) ([8e63e61](https://github.com/DataBiosphere/data-portal/commit/8e63e6157bd2df79c7febfbb93ec7bee069984a3))


### Chores

* add robots.txt for bot crawl protection ([#3064](https://github.com/DataBiosphere/data-portal/issues/3064)) ([54e467b](https://github.com/DataBiosphere/data-portal/commit/54e467bc6f5ada0e474dce3e4c83e40889c0559f))
* comment out gut atlas to hide unpublished tracker content ([#3101](https://github.com/DataBiosphere/data-portal/issues/3101)) ([#3102](https://github.com/DataBiosphere/data-portal/issues/3102)) ([6f79fa0](https://github.com/DataBiosphere/data-portal/commit/6f79fa023c53eb2259478eed13ca885fe126bc29))
* update analytics package dependency to main ([#3080](https://github.com/DataBiosphere/data-portal/issues/3080)) ([f997c30](https://github.com/DataBiosphere/data-portal/commit/f997c302ed85d978d00fb7faa4729987351c8f22))
* update analytics package dependency to main [#3063](https://github.com/DataBiosphere/data-portal/issues/3063) ([f997c30](https://github.com/DataBiosphere/data-portal/commit/f997c302ed85d978d00fb7faa4729987351c8f22))
* update analytics to May 2026 ([#3082](https://github.com/DataBiosphere/data-portal/issues/3082)) ([fedbda6](https://github.com/DataBiosphere/data-portal/commit/fedbda682c5ee4a3cfab2640b8c715e946983a9e))
* update catalog to dcp60 ([#3100](https://github.com/DataBiosphere/data-portal/issues/3100)) ([aadadea](https://github.com/DataBiosphere/data-portal/commit/aadadea7a394e90f56ba6c12bc3e578ff6d649ea))
* update catalog to dcp60 [#3099](https://github.com/DataBiosphere/data-portal/issues/3099) ([aadadea](https://github.com/DataBiosphere/data-portal/commit/aadadea7a394e90f56ba6c12bc3e578ff6d649ea))
* update findable-ui to v50 and run audit fix ([#2951](https://github.com/DataBiosphere/data-portal/issues/2951)) ([56cf597](https://github.com/DataBiosphere/data-portal/commit/56cf5971fbcb74737363c91ff17460a6c9a63a3c))

## [2.12.0](https://github.com/DataBiosphere/data-portal/compare/v2.11.0...v2.12.0) (2026-05-19)


### Features

* add "recommended" tag to metadata dictionary fields ([#3062](https://github.com/DataBiosphere/data-portal/issues/3062)) ([#3065](https://github.com/DataBiosphere/data-portal/issues/3065)) ([d79869b](https://github.com/DataBiosphere/data-portal/commit/d79869b5aaa67a1e0c95470903763120bfe31e14))

## [2.11.0](https://github.com/DataBiosphere/data-portal/compare/v2.10.1...v2.11.0) (2026-05-18)


### Features

* add static analytics site generator for HCA Data Portal ([#3034](https://github.com/DataBiosphere/data-portal/issues/3034)) ([95af303](https://github.com/DataBiosphere/data-portal/commit/95af303d24a18fbb199f6d4144c23662acd41a96))
* make expand on data dictionary more obvious ([#3036](https://github.com/DataBiosphere/data-portal/issues/3036)) ([#3061](https://github.com/DataBiosphere/data-portal/issues/3061)) ([76d32c3](https://github.com/DataBiosphere/data-portal/commit/76d32c33cfdee928ef5ea8bdcf0bf586e9485cb7))


### Bug Fixes

* add errorboundary to _app ([#3023](https://github.com/DataBiosphere/data-portal/issues/3023)) ([#3024](https://github.com/DataBiosphere/data-portal/issues/3024)) ([0563d29](https://github.com/DataBiosphere/data-portal/commit/0563d29c350870331618b72647642a31bca17665))
* change source of development_stage_ontology_term_id from cellxgene to hca ([#3007](https://github.com/DataBiosphere/data-portal/issues/3007)) ([#3013](https://github.com/DataBiosphere/data-portal/issues/3013)) ([ea08ec6](https://github.com/DataBiosphere/data-portal/commit/ea08ec60d5e4df4d731ccd5183e5de3ddf36cca9))
* remove self_reported_ethnicity_ontology_term_id from tier 1 dictionary ([#3006](https://github.com/DataBiosphere/data-portal/issues/3006)) ([#3012](https://github.com/DataBiosphere/data-portal/issues/3012)) ([bae24fe](https://github.com/DataBiosphere/data-portal/commit/bae24fe53885162dad2e0e0bfe59925b6ffca6f0))
* update retina cell atlas link to published nature genetics paper ([#3039](https://github.com/DataBiosphere/data-portal/issues/3039)) ([#3043](https://github.com/DataBiosphere/data-portal/issues/3043)) ([0dae6c2](https://github.com/DataBiosphere/data-portal/commit/0dae6c22e7c57586f3bd1847fb9f19704dcc7f24))


### Chores

* **deps:** bump next from 15.5.15 to 15.5.18 ([#3059](https://github.com/DataBiosphere/data-portal/issues/3059)) ([952513e](https://github.com/DataBiosphere/data-portal/commit/952513e0188f3423da7805637398251387e24526))
* upgrade findable-ui to v51.1.0 ([#3020](https://github.com/DataBiosphere/data-portal/issues/3020)) ([2aa36b3](https://github.com/DataBiosphere/data-portal/commit/2aa36b343814996cb59369ebf56a3cf3bf4b6f2b))

## [2.10.1](https://github.com/DataBiosphere/data-portal/compare/v2.10.0...v2.10.1) (2026-04-23)


### Bug Fixes

* update feature_is_filtered description to current cellxgene schema text ([#2989](https://github.com/DataBiosphere/data-portal/issues/2989)) ([#3004](https://github.com/DataBiosphere/data-portal/issues/3004)) ([0eb9fad](https://github.com/DataBiosphere/data-portal/commit/0eb9fad4bf70ed196f672eaf0d08da088385772f))


### Chores

* enable `prettier-plugin-organize-imports` ([#2987](https://github.com/DataBiosphere/data-portal/issues/2987)) ([#2990](https://github.com/DataBiosphere/data-portal/issues/2990)) ([4a1f02e](https://github.com/DataBiosphere/data-portal/commit/4a1f02edad135192dd946d5b7b7893427f068f63))
* update catalog to dcp59 ([#3010](https://github.com/DataBiosphere/data-portal/issues/3010)) ([19433bb](https://github.com/DataBiosphere/data-portal/commit/19433bbb6621f4692269d1217a390cd3dafef20c))
* update catalog to dcp59 [#3009](https://github.com/DataBiosphere/data-portal/issues/3009) ([19433bb](https://github.com/DataBiosphere/data-portal/commit/19433bbb6621f4692269d1217a390cd3dafef20c))

## [2.10.0](https://github.com/DataBiosphere/data-portal/compare/v2.9.2...v2.10.0) (2026-04-22)


### Features

* add "strongly recommended" requirement level to metadata dictionary ([#2976](https://github.com/DataBiosphere/data-portal/issues/2976)) ([#2978](https://github.com/DataBiosphere/data-portal/issues/2978)) ([89963f1](https://github.com/DataBiosphere/data-portal/commit/89963f1dd540c1e49fa44f571862305c1baa1c3a))


### Bug Fixes

* make cell_type_ontology_term_id optional in tier 1 dictionary ([#2977](https://github.com/DataBiosphere/data-portal/issues/2977)) ([#2991](https://github.com/DataBiosphere/data-portal/issues/2991)) ([3559a4a](https://github.com/DataBiosphere/data-portal/commit/3559a4ad8114c611953b63f9644342dcf17d67b2))
* move ambient_count_correction and doublet_detection from uns to obs ([#2988](https://github.com/DataBiosphere/data-portal/issues/2988)) ([#2992](https://github.com/DataBiosphere/data-portal/issues/2992)) ([58490df](https://github.com/DataBiosphere/data-portal/commit/58490df3deb54204b6919213ba7ce45e3b7aa361))


### Chores

* update findable-ui to latest version ([#2951](https://github.com/DataBiosphere/data-portal/issues/2951)) ([#2952](https://github.com/DataBiosphere/data-portal/issues/2952)) ([e0fac07](https://github.com/DataBiosphere/data-portal/commit/e0fac07be9a63a9e497fdcdee83b2f64dadddb69))
* update findable-ui to v50 and run audit fix ([#2951](https://github.com/DataBiosphere/data-portal/issues/2951)) ([e0fac07](https://github.com/DataBiosphere/data-portal/commit/e0fac07be9a63a9e497fdcdee83b2f64dadddb69))
* upgrade findable-ui to v51 and remove next-auth ([#3001](https://github.com/DataBiosphere/data-portal/issues/3001)) ([#3002](https://github.com/DataBiosphere/data-portal/issues/3002)) ([971a33a](https://github.com/DataBiosphere/data-portal/commit/971a33adb619f7980bb7b464e97767b3f4e54d4c))

## [2.9.2](https://github.com/DataBiosphere/data-portal/compare/v2.9.1...v2.9.2) (2026-03-31)


### Chores

* update catalog to dcp58 and add release notes ([#2933](https://github.com/DataBiosphere/data-portal/issues/2933)) ([67be845](https://github.com/DataBiosphere/data-portal/commit/67be8455721bcf659dcbce1021931ee18b704f14))
* update catalog to dcp58 and add release notes [#2932](https://github.com/DataBiosphere/data-portal/issues/2932) ([67be845](https://github.com/DataBiosphere/data-portal/commit/67be8455721bcf659dcbce1021931ee18b704f14))

## [2.9.1](https://github.com/DataBiosphere/data-portal/compare/v2.9.0...v2.9.1) (2026-03-20)


### Chores

* update catalog to dcp57 and add release notes ([#2882](https://github.com/DataBiosphere/data-portal/issues/2882)) ([317468a](https://github.com/DataBiosphere/data-portal/commit/317468a9c8c7fde3a8358c701b0570ab068afca2))

## [2.9.0](https://github.com/DataBiosphere/data-portal/compare/v2.8.0...v2.9.0) (2026-01-26)


### Features

* remove datasets tab for all non published atlases ([#2873](https://github.com/DataBiosphere/data-portal/issues/2873)) ([#2876](https://github.com/DataBiosphere/data-portal/issues/2876)) ([cab1bd7](https://github.com/DataBiosphere/data-portal/commit/cab1bd7cf7f93c0c14748ce526cebc23e03f5e51))


### Chores

* update findable-ui to v48 and node to 22.12.0 ([#2877](https://github.com/DataBiosphere/data-portal/issues/2877)) ([#2878](https://github.com/DataBiosphere/data-portal/issues/2878)) ([9b5ee13](https://github.com/DataBiosphere/data-portal/commit/9b5ee130b1976b026424f6366e2aa86e2e8ba027))


### Content

* rename 'component atlases' to 'integrated objects' on the atlas detail page ([#2872](https://github.com/DataBiosphere/data-portal/issues/2872)) ([#2874](https://github.com/DataBiosphere/data-portal/issues/2874)) ([9f2a004](https://github.com/DataBiosphere/data-portal/commit/9f2a004c43566968716dcc0644f5a842d04b7796))

## [2.8.0](https://github.com/DataBiosphere/data-portal/compare/v2.7.2...v2.8.0) (2025-12-20)


### Features

* updates for oral and craniofacial bionetwork name and slug ([#2863](https://github.com/DataBiosphere/data-portal/issues/2863)) ([#2864](https://github.com/DataBiosphere/data-portal/issues/2864)) ([8cc9a73](https://github.com/DataBiosphere/data-portal/commit/8cc9a73606d416bf8550113362addafa9ce3a924))


### Chores

* add December 19, 2025 release notes and update catalog to dcp56 ([#2871](https://github.com/DataBiosphere/data-portal/issues/2871)) ([a69cfd1](https://github.com/DataBiosphere/data-portal/commit/a69cfd1edc2206e20c1bdb07a01ea62efcdcfee5))
* update findable-ui to latest v46.1.3 ([#2866](https://github.com/DataBiosphere/data-portal/issues/2866)) ([#2867](https://github.com/DataBiosphere/data-portal/issues/2867)) ([23c98dc](https://github.com/DataBiosphere/data-portal/commit/23c98dc7e81accf0514b595cd8eed5d19e52d45d))

## [2.7.2](https://github.com/DataBiosphere/data-portal/compare/v2.7.1...v2.7.2) (2025-11-21)


### Chores

* trigger release for dcp55 catalog update ([#2860](https://github.com/DataBiosphere/data-portal/issues/2860)) ([#2861](https://github.com/DataBiosphere/data-portal/issues/2861)) ([2b83618](https://github.com/DataBiosphere/data-portal/commit/2b8361836697c8e77ee6c5f6269c2350f340daf9))

## [2.7.1](https://github.com/DataBiosphere/data-portal/compare/v2.7.0...v2.7.1) (2025-10-28)


### Bug Fixes

* build failing due to large page size requests ([#2855](https://github.com/DataBiosphere/data-portal/issues/2855)) ([#2856](https://github.com/DataBiosphere/data-portal/issues/2856)) ([43fcaea](https://github.com/DataBiosphere/data-portal/commit/43fcaea825d61dee4638d2697b91fc56530417a9))


### Chores

* updated catalog and updates for dcp54 [#2853](https://github.com/DataBiosphere/data-portal/issues/2853) ([#2854](https://github.com/DataBiosphere/data-portal/issues/2854)) ([474eb42](https://github.com/DataBiosphere/data-portal/commit/474eb42e107e02dbc9af343cfbce35af4beec2bb))

## [2.7.0](https://github.com/DataBiosphere/data-portal/compare/v2.6.2...v2.7.0) (2025-10-06)


### Features

* optimize home page images ([#2845](https://github.com/DataBiosphere/data-portal/issues/2845)) ([#2846](https://github.com/DataBiosphere/data-portal/issues/2846)) ([e8a788d](https://github.com/DataBiosphere/data-portal/commit/e8a788d68b22fe87e23313fc7d1285644e02b749))


### Bug Fixes

* reverted release please version to 2.6.2 [#2850](https://github.com/DataBiosphere/data-portal/issues/2850) ([#2851](https://github.com/DataBiosphere/data-portal/issues/2851)) ([cf8795c](https://github.com/DataBiosphere/data-portal/commit/cf8795c067e3569837a5c6913c71f03d86bac805))


### Chores

* updated catalog and updates for dcp53 [#2848](https://github.com/DataBiosphere/data-portal/issues/2848) ([#2849](https://github.com/DataBiosphere/data-portal/issues/2849)) ([a73ab48](https://github.com/DataBiosphere/data-portal/commit/a73ab48f09467909ab6cfe4ccf7d1ea2e7136e81))

## [2.7.0](https://github.com/DataBiosphere/data-portal/compare/v2.6.1...v2.7.0) (2025-09-30)


### Features

* add bioturing link to atlas res under cellxgene collection ([#2842](https://github.com/DataBiosphere/data-portal/issues/2842)) ([#2843](https://github.com/DataBiosphere/data-portal/issues/2843)) ([a2f44d8](https://github.com/DataBiosphere/data-portal/commit/a2f44d8e997be9c932195b06e66b8af5dcda3c9c))


### Chores

* update findable-ui to latest v42.1.0 ([#2834](https://github.com/DataBiosphere/data-portal/issues/2834)) ([#2836](https://github.com/DataBiosphere/data-portal/issues/2836)) ([2a43523](https://github.com/DataBiosphere/data-portal/commit/2a43523fd0b4bd4e0acd5130ab9db4b3f44656e5))
* updated catalog and updates for dcp52 [#2839](https://github.com/DataBiosphere/data-portal/issues/2839) ([#2840](https://github.com/DataBiosphere/data-portal/issues/2840)) ([4e4e043](https://github.com/DataBiosphere/data-portal/commit/4e4e0430363ff8df6b2c891a509f7fedcf619f29))

## [2.6.1](https://github.com/DataBiosphere/data-portal/compare/v2.6.0...v2.6.1) (2025-08-11)


### Chores

* updated catalog and updates for dcp51 [#2831](https://github.com/DataBiosphere/data-portal/issues/2831) ([#2832](https://github.com/DataBiosphere/data-portal/issues/2832)) ([2fa2894](https://github.com/DataBiosphere/data-portal/commit/2fa2894693a530061ae59186e419fc3b9261ccf9))

## [2.6.0](https://github.com/DataBiosphere/data-portal/compare/v2.5.0...v2.6.0) (2025-08-04)


### Features

* data dictionary - add library entity ([#2805](https://github.com/DataBiosphere/data-portal/issues/2805)) ([36275cf](https://github.com/DataBiosphere/data-portal/commit/36275cfe04e66ca51c403234a34352c38545743d))
* data dictionary mvp ([#2743](https://github.com/DataBiosphere/data-portal/issues/2743)) ([#2800](https://github.com/DataBiosphere/data-portal/issues/2800)) ([36275cf](https://github.com/DataBiosphere/data-portal/commit/36275cfe04e66ca51c403234a34352c38545743d))


### Chores

* update findable-ui to latest version v41.0.0 ([#2801](https://github.com/DataBiosphere/data-portal/issues/2801)) ([36275cf](https://github.com/DataBiosphere/data-portal/commit/36275cfe04e66ca51c403234a34352c38545743d))


### Content

* check for and remove internal links to the following urls ([#2774](https://github.com/DataBiosphere/data-portal/issues/2774)) ([#2806](https://github.com/DataBiosphere/data-portal/issues/2806)) ([f4e6559](https://github.com/DataBiosphere/data-portal/commit/f4e6559c6a969b9964691e076369dcc7a1ca1b5c))

## [2.5.0](https://github.com/DataBiosphere/data-portal/compare/v2.4.7...v2.5.0) (2025-07-11)


### Features

* updated development network coordinators [#2765](https://github.com/DataBiosphere/data-portal/issues/2765) ([#2768](https://github.com/DataBiosphere/data-portal/issues/2768)) ([8e4bcfd](https://github.com/DataBiosphere/data-portal/commit/8e4bcfd91341cee33b60d2ba0f31e1f76ad64a7e))


### Chores

* updated catalog and updates for dcp50 [#2771](https://github.com/DataBiosphere/data-portal/issues/2771) ([#2772](https://github.com/DataBiosphere/data-portal/issues/2772)) ([f7d94c4](https://github.com/DataBiosphere/data-portal/commit/f7d94c4efdc6a67d99de2f02c22fd34d3041b010))

## [2.4.7](https://github.com/DataBiosphere/data-portal/compare/v2.4.6...v2.4.7) (2025-06-04)


### Content

* added tier 2 metadata folder link [#2766](https://github.com/DataBiosphere/data-portal/issues/2766) ([#2769](https://github.com/DataBiosphere/data-portal/issues/2769)) ([addf2cc](https://github.com/DataBiosphere/data-portal/commit/addf2cc5e58d641b88cd1d6bec253eff78a47172))

## [2.4.6](https://github.com/DataBiosphere/data-portal/compare/v2.4.5...v2.4.6) (2025-06-02)


### Chores

* updated catalog and updates for dcp49 [#2763](https://github.com/DataBiosphere/data-portal/issues/2763) ([#2764](https://github.com/DataBiosphere/data-portal/issues/2764)) ([effffc5](https://github.com/DataBiosphere/data-portal/commit/effffc5e3c14e0720a65c318bc6e524bfab3a45e))


### Content

* add endodern organoid atlas publication link ([#2758](https://github.com/DataBiosphere/data-portal/issues/2758)) ([#2759](https://github.com/DataBiosphere/data-portal/issues/2759)) ([b0604e1](https://github.com/DataBiosphere/data-portal/commit/b0604e1bd7e09bb7fd6b626f3abad13b43d0a126))

## [2.4.5](https://github.com/DataBiosphere/data-portal/compare/v2.4.4...v2.4.5) (2025-05-16)


### Chores

* ugpraded findable [#2747](https://github.com/DataBiosphere/data-portal/issues/2747) ([#2748](https://github.com/DataBiosphere/data-portal/issues/2748)) ([2a7856b](https://github.com/DataBiosphere/data-portal/commit/2a7856baa84fe6774cba82886074bcab99f83b34))
* updated catalog and updates for dcp48 [#2753](https://github.com/DataBiosphere/data-portal/issues/2753) ([#2754](https://github.com/DataBiosphere/data-portal/issues/2754)) ([a5fa8ea](https://github.com/DataBiosphere/data-portal/commit/a5fa8ea6d52c1759aac0be5e8010ac5d4bceb987))
* upgraded findable to 29.0.2 [#2750](https://github.com/DataBiosphere/data-portal/issues/2750) ([#2751](https://github.com/DataBiosphere/data-portal/issues/2751)) ([fcc0b49](https://github.com/DataBiosphere/data-portal/commit/fcc0b492781e911905b8351e1c941112ce049319))

## [2.4.4](https://github.com/DataBiosphere/data-portal/compare/v2.4.3...v2.4.4) (2025-04-24)


### Chores

* update findable-ui to latest version v26.0.0 ([#2744](https://github.com/DataBiosphere/data-portal/issues/2744)) ([#2745](https://github.com/DataBiosphere/data-portal/issues/2745)) ([80a967b](https://github.com/DataBiosphere/data-portal/commit/80a967bd6551a46c356d05eeb0924648176f9f09))

## [2.4.3](https://github.com/DataBiosphere/data-portal/compare/v2.4.2...v2.4.3) (2025-04-16)


### Chores

* updated catalog to dcp47 [#2739](https://github.com/DataBiosphere/data-portal/issues/2739) ([#2740](https://github.com/DataBiosphere/data-portal/issues/2740)) ([547fd00](https://github.com/DataBiosphere/data-portal/commit/547fd00cb6e34af077b67db58228d86367c84e8c))


### Content

* updated updates for dcp47 [#2738](https://github.com/DataBiosphere/data-portal/issues/2738) ([#2742](https://github.com/DataBiosphere/data-portal/issues/2742)) ([25ccadd](https://github.com/DataBiosphere/data-portal/commit/25ccadda4487067b8ada4e62482c47d523c25a63))

## [2.4.2](https://github.com/DataBiosphere/data-portal/compare/v2.4.1...v2.4.2) (2025-04-03)


### Chores

* update analytics report to adjust sheet order and activity over time start ([#2730](https://github.com/DataBiosphere/data-portal/issues/2730)) ([#2733](https://github.com/DataBiosphere/data-portal/issues/2733)) ([ad7cd25](https://github.com/DataBiosphere/data-portal/commit/ad7cd25f3d41c725dc6c7b662658b58c67b2077e))
* update findable-ui to latest v22.0.0 ([#2731](https://github.com/DataBiosphere/data-portal/issues/2731)) ([#2732](https://github.com/DataBiosphere/data-portal/issues/2732)) ([798c9b6](https://github.com/DataBiosphere/data-portal/commit/798c9b69e7eb99964cb351922195e62b0cc074ca))
* upgrade findable-ui package to latest ([#2727](https://github.com/DataBiosphere/data-portal/issues/2727)) ([#2728](https://github.com/DataBiosphere/data-portal/issues/2728)) ([e01f67c](https://github.com/DataBiosphere/data-portal/commit/e01f67c3437c74ea2d9a8d7725b577de1a80c736))


### Content

* removed stale API docs [#2736](https://github.com/DataBiosphere/data-portal/issues/2736) ([#2737](https://github.com/DataBiosphere/data-portal/issues/2737)) ([50fa9d9](https://github.com/DataBiosphere/data-portal/commit/50fa9d92705d8936004864370355186698575188))

## [2.4.1](https://github.com/DataBiosphere/data-portal/compare/v2.4.0...v2.4.1) (2025-02-28)


### Chores

* updated catalog to dcp46 [#2719](https://github.com/DataBiosphere/data-portal/issues/2719) ([#2721](https://github.com/DataBiosphere/data-portal/issues/2721)) ([37b826d](https://github.com/DataBiosphere/data-portal/commit/37b826df488be2d5773cdfa66157b69e52c30d1e))


### Content

* dcp45 update page [#2720](https://github.com/DataBiosphere/data-portal/issues/2720) ([#2722](https://github.com/DataBiosphere/data-portal/issues/2722)) ([242c107](https://github.com/DataBiosphere/data-portal/commit/242c107e1c0b5fa8a390af540c5a5799d3f9a2eb))

## [2.4.0](https://github.com/DataBiosphere/data-portal/compare/v2.3.1...v2.4.0) (2025-02-12)


### Features

* add organoid endoderm atlas to the data portal ([#2646](https://github.com/DataBiosphere/data-portal/issues/2646)) ([#2650](https://github.com/DataBiosphere/data-portal/issues/2650)) ([31c7a32](https://github.com/DataBiosphere/data-portal/commit/31c7a326faf7aeecafb08324d546abb6b6cd15d5))
* added analytics report generator ([#2641](https://github.com/DataBiosphere/data-portal/issues/2641)) ([#2694](https://github.com/DataBiosphere/data-portal/issues/2694)) ([8ab8440](https://github.com/DataBiosphere/data-portal/commit/8ab84403a4df6106d8fc5bf094f09fb8a3053638))
* added monthly traffic summaries to analytics ([#2707](https://github.com/DataBiosphere/data-portal/issues/2707)) ([#2718](https://github.com/DataBiosphere/data-portal/issues/2718)) ([3d0a835](https://github.com/DataBiosphere/data-portal/commit/3d0a835c8bddfd24663fa9305bf80d47c0641ba7))
* added pageviews to analytics report ([#2642](https://github.com/DataBiosphere/data-portal/issues/2642)) ([#2700](https://github.com/DataBiosphere/data-portal/issues/2700)) ([2f78823](https://github.com/DataBiosphere/data-portal/commit/2f788235496922a573119bbb8b7e71dd86e45344))

## [2.3.1](https://github.com/DataBiosphere/data-portal/compare/v2.3.0...v2.3.1) (2025-01-21)


### Chores

* bump default catalog to dcp45 ([#2674](https://github.com/DataBiosphere/data-portal/issues/2674)) ([#2675](https://github.com/DataBiosphere/data-portal/issues/2675)) ([206ea73](https://github.com/DataBiosphere/data-portal/commit/206ea7322b967064cfc81c39e7f8cd46dc5c6cee))
* updated updates page for dcp 44 ([#2593](https://github.com/DataBiosphere/data-portal/issues/2593)) ([#2677](https://github.com/DataBiosphere/data-portal/issues/2677)) ([d2bec05](https://github.com/DataBiosphere/data-portal/commit/d2bec051cce6ad28551a06b394f88999b121ddb4))


### Content

* dcp45 update page ([#2667](https://github.com/DataBiosphere/data-portal/issues/2667)) ([#2687](https://github.com/DataBiosphere/data-portal/issues/2687)) ([ce352cd](https://github.com/DataBiosphere/data-portal/commit/ce352cdcf7c3270f14c896d5878ce25a142b4eff))

## [2.3.0](https://github.com/DataBiosphere/data-portal/compare/v2.2.0...v2.3.0) (2024-12-23)


### Features

* publish neural organoid atlas on the atlas page ([#2622](https://github.com/DataBiosphere/data-portal/issues/2622)) ([#2624](https://github.com/DataBiosphere/data-portal/issues/2624)) ([9498d89](https://github.com/DataBiosphere/data-portal/commit/9498d89740450a7f56c3bb51ae61292a209622ad))


### Chores

* update dev dependencies to latest ([#2603](https://github.com/DataBiosphere/data-portal/issues/2603)) ([64d5912](https://github.com/DataBiosphere/data-portal/commit/64d5912667ad92815ca18df205eb31330cfc1d02))
* updated catalog to dcp44 ([#2592](https://github.com/DataBiosphere/data-portal/issues/2592)) ([#2595](https://github.com/DataBiosphere/data-portal/issues/2595)) ([2dbcf3d](https://github.com/DataBiosphere/data-portal/commit/2dbcf3d1fa645362ddd121dfa95b69e8d764f0a4))


### Content

* updated dcp updates page ([#2591](https://github.com/DataBiosphere/data-portal/issues/2591)) ([#2594](https://github.com/DataBiosphere/data-portal/issues/2594)) ([3059608](https://github.com/DataBiosphere/data-portal/commit/30596087c59a779992896a95c233680a5f3daa52))

## [2.2.0](https://github.com/DataBiosphere/data-portal/compare/v2.1.0...v2.2.0) (2024-11-22)


### Features

* add version info to environment ([#2548](https://github.com/DataBiosphere/data-portal/issues/2548)) ([#2549](https://github.com/DataBiosphere/data-portal/issues/2549)) ([c9c4fb4](https://github.com/DataBiosphere/data-portal/commit/c9c4fb48eec6be6d95f70797623b0b47e3b62683))
* add version info to footer ([#2565](https://github.com/DataBiosphere/data-portal/issues/2565)) ([#2566](https://github.com/DataBiosphere/data-portal/issues/2566)) ([c637359](https://github.com/DataBiosphere/data-portal/commit/c637359483dae767e3b94a647e17b5117955859b))
* remove PAT for release please ([#2551](https://github.com/DataBiosphere/data-portal/issues/2551)) ([#2552](https://github.com/DataBiosphere/data-portal/issues/2552)) ([9b04d25](https://github.com/DataBiosphere/data-portal/commit/9b04d25fa7f03765189afa64fdad31bbb4ec9e8c))
* update updates page layout for new mocks ([#2495](https://github.com/DataBiosphere/data-portal/issues/2495)) ([#2573](https://github.com/DataBiosphere/data-portal/issues/2573)) ([e1b4c25](https://github.com/DataBiosphere/data-portal/commit/e1b4c2546633fce47aa65eabcef2b417014f4e36))


### Bug Fixes

* append newline before other content in `set-version.sh` ([#2564](https://github.com/DataBiosphere/data-portal/issues/2564)) ([#2570](https://github.com/DataBiosphere/data-portal/issues/2570)) ([b01e082](https://github.com/DataBiosphere/data-portal/commit/b01e082759a6e6b1b968097a31c6955148c3a9da))


### Chores

* added analytics readme ([#2436](https://github.com/DataBiosphere/data-portal/issues/2436)) ([#2442](https://github.com/DataBiosphere/data-portal/issues/2442)) ([2aba3ec](https://github.com/DataBiosphere/data-portal/commit/2aba3ec058d8d437ffbb97cd33a9d68b0cf1aa4d))
* allow `content` commit type ([#2544](https://github.com/DataBiosphere/data-portal/issues/2544)) ([#2545](https://github.com/DataBiosphere/data-portal/issues/2545)) ([3e467c8](https://github.com/DataBiosphere/data-portal/commit/3e467c8c2dc36951656125a7988992e2f356de7b))
* reinstall dependencies for latest security fixes ([#2555](https://github.com/DataBiosphere/data-portal/issues/2555)) ([#2556](https://github.com/DataBiosphere/data-portal/issues/2556)) ([75f90d8](https://github.com/DataBiosphere/data-portal/commit/75f90d84cde573716a0640fd39f0678041835d03))
* upgrade findable-ui to 15.0.0 ([#2550](https://github.com/DataBiosphere/data-portal/issues/2550)) ([#2563](https://github.com/DataBiosphere/data-portal/issues/2563)) ([15bd82b](https://github.com/DataBiosphere/data-portal/commit/15bd82b9e6a98b74b85623702f01b101da36a847))

## [2.1.0](https://github.com/DataBiosphere/data-portal/compare/v2.0.0...v2.1.0) (2024-11-08)


### Features

* add release please action to automate releases ([#2497](https://github.com/DataBiosphere/data-portal/issues/2497)) ([#2498](https://github.com/DataBiosphere/data-portal/issues/2498)) ([dd4d815](https://github.com/DataBiosphere/data-portal/commit/dd4d815fbdc6f185bace3a17a96ba0160abcbd0c))
* update catalog to dcp43 ([#2491](https://github.com/DataBiosphere/data-portal/issues/2491)) ([#2492](https://github.com/DataBiosphere/data-portal/issues/2492)) ([d951290](https://github.com/DataBiosphere/data-portal/commit/d951290320240f72aa82efaba548aa21d16e410c))


### Chores

* delete gatsby site ([#2484](https://github.com/DataBiosphere/data-portal/issues/2484)) ([#2489](https://github.com/DataBiosphere/data-portal/issues/2489)) ([2649ca2](https://github.com/DataBiosphere/data-portal/commit/2649ca25167299376a9e308ab085e8c0f8a54e5e))
* move next site to top level of repository ([#2490](https://github.com/DataBiosphere/data-portal/issues/2490)) ([#2494](https://github.com/DataBiosphere/data-portal/issues/2494)) ([a8e6598](https://github.com/DataBiosphere/data-portal/commit/a8e659809e7bc76145fb0bba748b0eb70c903cec))
* update findable-ui ([#2478](https://github.com/DataBiosphere/data-portal/issues/2478)) ([#2537](https://github.com/DataBiosphere/data-portal/issues/2537)) ([850ee16](https://github.com/DataBiosphere/data-portal/commit/850ee16da1b30e24e268d887ee5f61b1e5bf5883))
