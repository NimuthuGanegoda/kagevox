import os
import warnings
from datetime import datetime
import onnxruntime as ort


def _ts():
    return datetime.now().strftime('[%m/%d/%Y-%H:%M:%S]')


# Provider of the most recently created session, so launchers and
# diagnostics can surface a silent CPU fallback without re-inspecting
# every session object.
_LAST_PROVIDER = None


def get_last_provider():
    """Return the active provider of the last session created, or None."""
    return _LAST_PROVIDER


def _strict_mode():
    return os.environ.get('KAGEVOX_ORT_STRICT', '').strip().lower() in ('1', 'true', 'yes')


_PROVIDER_TO_DEVICE = {
    'DmlExecutionProvider': 'dml',
    # OpenVINO does not accept 'openvino' as an OrtValue device string; CPU OrtValues
    # work cleanly with OpenVINOExecutionProvider without raising InvalidArgument.
    'OpenVINOExecutionProvider': 'cpu',
    'CUDAExecutionProvider': 'cuda',
}


def get_ort_device(session: ort.InferenceSession) -> str:
    """Map an InferenceSession's active provider to the OrtValue device string."""
    providers = session.get_providers()
    if not providers:
        return 'cpu'
    return _PROVIDER_TO_DEVICE.get(providers[0], 'cpu')


def createORTSession(model_path: str, device_id: int = 0):
    """Create an ONNX Runtime inference session with optimized provider selection."""
    if not os.path.isfile(model_path) or os.path.getsize(model_path) == 0:
        raise FileNotFoundError(
            f"ONNX model weight file is missing or empty (0 bytes): {model_path}\n"
            "Download or copy valid THA3/THA4 ONNX weights into desktop/data/models/ "
            "(see desktop/README.md, 'Model weights')."
        )
    filename = os.path.basename(model_path)
    print(f'{_ts()} [ORT] Loading ONNX model from path {model_path}...')

    available_providers = ort.get_available_providers()
    providers = []
    provider_options = []

    # 1. DirectML (Best for most Windows GPUs)
    if 'DmlExecutionProvider' in available_providers:
        providers.append('DmlExecutionProvider')
        provider_options.append({'device_id': device_id})

    # 2. OpenVINO (Intel GPUs/CPUs/NPUs - let OpenVINO auto-select instead of forcing NPU_FP16)
    if 'OpenVINOExecutionProvider' in available_providers:
        providers.append('OpenVINOExecutionProvider')
        provider_options.append({})

    # 3. CUDA (For Nvidia GPUs if not using TensorRT)
    if 'CUDAExecutionProvider' in available_providers:
        providers.append('CUDAExecutionProvider')
        provider_options.append({'device_id': device_id})

    # Always include CPU fallback
    providers.append('CPUExecutionProvider')
    provider_options.append({})

    options = ort.SessionOptions()
    # DirectML does not support memory-pattern optimization; enabling it forces
    # initialization to fail and silently selects the CPU fallback below.
    options.enable_mem_pattern = 'DmlExecutionProvider' not in providers
    options.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
    options.execution_mode = ort.ExecutionMode.ORT_SEQUENTIAL
    options.enable_cpu_mem_arena = True

    try:
        session = ort.InferenceSession(model_path, sess_options=options, providers=providers, provider_options=provider_options)
    except Exception as e:
        print(f'{_ts()} [ORT] Warning: Failed to load with preferred providers. Error: {e}')
        print(f'{_ts()} [ORT] Falling back to CPU...')
        session = ort.InferenceSession(model_path, sess_options=options, providers=['CPUExecutionProvider'])

    active_provider = session.get_providers()[0]
    global _LAST_PROVIDER
    _LAST_PROVIDER = active_provider
    print(f'{_ts()} [ORT] Completed loading session: {filename}')
    print(f'{_ts()} [ORT] Active provider: {active_provider}')

    if active_provider == 'CPUExecutionProvider' and len(providers) > 1:
        # A GPU-capable provider was requested but the session landed on
        # CPU — frame generation will be slow and the user should know why.
        message = (
            f'ONNX Runtime fell back to CPUExecutionProvider for {filename} '
            f'(requested: {", ".join(providers)}). GPU acceleration is not '
            'active; expect slow frame generation. Check GPU drivers and '
            'that the matching onnxruntime build is installed.'
        )
        print(f'{_ts()} [ORT] WARNING: {message}')
        if _strict_mode():
            raise RuntimeError(message)
        warnings.warn(message, RuntimeWarning, stacklevel=2)

    return session