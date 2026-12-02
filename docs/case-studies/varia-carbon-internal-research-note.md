# Varia Carbon — Internal Research Project Note
**Status:** Research prototype; validation rebuild required; not suitable for MRV or carbon-credit decisions.

## Research question
Can soil organic carbon concentration (SOC) be estimated from environmental and geospatial predictors at a defined spatial and sampling scale?

## Legacy model interface
The legacy repository describes five inputs:
- NDVI
- annual precipitation
- mean annual temperature
- elevation
- clay content

The legacy FastAPI endpoint loads a serialized model and returns a single predicted SOC percentage. The model's training provenance, feature transformations, calibration domain and deployment parity have not yet been independently verified in this audit.

## Claims not approved for external use
Do not repeat legacy README claims about:
- R² = 0.786 / cross-validation = 0.827 until the exact dataset split and evaluation code are reproduced;
- MAE / RMSE as current performance without checking target units and data transformations;
- cost savings versus laboratory tests;
- performance at 10,000+ hectares or across new regions;
- carbon-credit potential, MRV readiness or audit suitability;
- model transparency or reproducibility without a complete artifact and environment manifest.

## Validation rebuild
1. Identify exact LUCAS release, target variable, units, sample count and exclusions.
2. Reproduce preprocessing from raw source data.
3. Check missingness, spatial clustering and duplicated samples.
4. Split by spatial groups / regions where appropriate; avoid random-only evaluation if it leaks nearby samples.
5. Freeze feature transformations and model artifact.
6. Report R², MAE and RMSE with units, plus baseline comparison.
7. Evaluate residuals by region, soil group and target range.
8. Quantify uncertainty and define extrapolation warnings.
9. Compare deployed artifact to the evaluated artifact using hashes.
10. Validate against independent local ground-truth samples before any operational claim.

## Current safe product description
Varia Carbon is a research prototype exploring soil organic carbon estimation from environmental and geospatial predictors. Its validation protocol and data provenance are being rebuilt. It is not currently offered for MRV, carbon-credit issuance, audit, regulatory reporting or high-stakes soil decisions.

## Proposed next-step engagement
A data and feasibility assessment can examine a client's SOC data availability, predictor coverage, spatial resolution and validation design. This is a research/data-readiness service, not a promise of SOC accuracy or carbon-credit eligibility.

## Required visuals
- Map of source sample distribution (with dataset citation).
- Observed versus predicted SOC plot from a reproducible held-out set.
- Residual distribution and regional performance breakdown.
- Uncertainty / applicability-domain visualization.
- Explicit note distinguishing research prediction from MRV evidence.
