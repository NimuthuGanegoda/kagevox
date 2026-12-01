# Desktop acceleration and lower-power hardware

The default installer selects one ONNX Runtime distribution: DirectML on Windows
and CPU ONNX Runtime elsewhere. Provider availability depends on the installed
runtime and graphics drivers. A provider being listed does not prove that a model
runs successfully or meets a target frame rate.

## OpenVINO experiments

Use a separate virtual environment for OpenVINO. Do not install
onnxruntime-openvino over CPU or DirectML runtime packages; those distributions
write the same Python module. The renderer recognizes OpenVINO when available,
but its automatic device selection does not guarantee execution on an Intel NPU.
Confirm the chosen device and timing on the target hardware.

## Practical tuning

Start with a model known to load on your provider and a low frame-rate target.
Compare FP32 and FP16 on that machine: half precision can reduce memory use but
is not universally supported or faster. RIFE interpolation adds model inference
and memory costs; benchmark it instead of assuming it improves performance.

Reduce output resolution or expensive options before increasing cache sizes.
If artifacts appear, try the model's full-precision variant and check the provider
and driver logs. Actual GPU/NPU performance was not verified in the Linux audit.
