# Varia Vision — Internal Technical Project Note
**Status:** Internal prototype; not a customer case study; field validation pending.

## Problem context
Weed detection from aerial RGB imagery is a potentially useful computer-vision workflow for crop monitoring and precision-agriculture operations. Its operational value depends on image acquisition conditions, ground sampling distance, crop stage, annotation quality, weed-class definition and the workflow that consumes the detections.

## Prototype scope
The current public description of Varia Vision is an experimental weed-detection workflow for RGB aerial imagery, using a YOLOv8n model and a FastAPI inference service with ONNX deployment. The website currently describes one deployed weed class and explicitly marks field validation as pending.

## What this project note can claim
- A computer-vision prototype has been developed.
- The intended input domain is RGB aerial imagery.
- The current service architecture includes FastAPI and ONNX inference.
- The prototype is not represented as field-validated or production-ready.

## Evidence still required
1. Freeze the exact model artifact, code commit and inference configuration.
2. Document dataset source, number of images, geographic/seasonal coverage and license.
3. Audit train/validation/test separation and possible spatial or temporal leakage.
4. Document class mapping and annotation protocol.
5. Re-run evaluation and record precision, recall, F1, mAP@0.5 and mAP@0.5:0.95.
6. Report per-class metrics and confusion matrix; do not rely on one aggregate score.
7. Benchmark latency with hardware, image size, batch size and warm/cold-start conditions stated.
8. Test representative customer imagery and document failure modes.
9. Verify API health, request validation, file-size limits, timeouts and error responses.
10. Define a pilot acceptance protocol before any customer deployment.

## Pilot offer (proposed, not yet committed)
A bounded feasibility/pilot assessment can be scoped around a customer-supplied, permission-cleared sample of aerial imagery. Deliverables should include an image/data suitability review, baseline model evaluation, failure examples, integration requirements and a recommendation. No field-performance guarantee should be offered.

## Publication-ready summary
Varia Vision is an internal computer-vision prototype exploring weed detection in RGB aerial imagery. The current workflow combines a YOLOv8n model with an API-based inference path. The next development phase is focused on reproducible evaluation, image-domain limits, API reliability and testing against representative field imagery. Field validation is still pending.

## Required visuals
- One permission-cleared RGB aerial image.
- The same image with ground-truth annotations.
- Model output with confidence scores, clearly labelled as a prototype result.
- A compact evaluation chart after the evaluation has been rerun.
