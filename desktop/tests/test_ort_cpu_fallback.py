"""Desktop ORT provider selection: CPU fallback must be surfaced, not silent."""

import importlib.util
import os
import sys
import types
import warnings

import pytest

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DESKTOP_ROOT = os.path.join(REPO_ROOT, "desktop")
if DESKTOP_ROOT not in sys.path:
    sys.path.append(DESKTOP_ROOT)


def _load_ort_utils(monkeypatch, available_providers, active_provider):
    fake_ort = types.ModuleType("onnxruntime")
    fake_ort.get_available_providers = lambda: list(available_providers)

    class _FakeSessionOptions:
        def __init__(self):
            self.enable_mem_pattern = None
            self.graph_optimization_level = None
            self.execution_mode = None
            self.enable_cpu_mem_arena = None

    class _FakeSession:
        def __init__(self, model_path, sess_options=None, providers=None, provider_options=None):
            self._providers = [active_provider]

        def get_providers(self):
            return list(self._providers)

    fake_ort.SessionOptions = _FakeSessionOptions
    fake_ort.InferenceSession = _FakeSession
    fake_ort.GraphOptimizationLevel = types.SimpleNamespace(ORT_ENABLE_ALL=1)
    fake_ort.ExecutionMode = types.SimpleNamespace(ORT_SEQUENTIAL=1)
    monkeypatch.setitem(sys.modules, "onnxruntime", fake_ort)

    ort_utils_path = os.path.join(DESKTOP_ROOT, "ezvtuber-rt", "ezvtb_rt", "ort_utils.py")
    spec = importlib.util.spec_from_file_location("_test_ort_utils_fallback", ort_utils_path)
    ort_utils = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(ort_utils)
    return ort_utils


def _model_file(tmp_path):
    model = tmp_path / "face_morpher.onnx"
    model.write_bytes(b"not-a-real-onnx-but-nonempty")
    return str(model)


def test_cpu_fallback_warns_when_gpu_provider_requested(monkeypatch, tmp_path):
    ort_utils = _load_ort_utils(
        monkeypatch,
        available_providers=["DmlExecutionProvider", "CPUExecutionProvider"],
        active_provider="CPUExecutionProvider",
    )
    with pytest.warns(RuntimeWarning, match="fell back to CPUExecutionProvider"):
        session = ort_utils.createORTSession(_model_file(tmp_path))
    assert session.get_providers() == ["CPUExecutionProvider"]
    assert ort_utils.get_last_provider() == "CPUExecutionProvider"


def test_cpu_fallback_raises_in_strict_mode(monkeypatch, tmp_path):
    monkeypatch.setenv("KAGEVOX_ORT_STRICT", "1")
    ort_utils = _load_ort_utils(
        monkeypatch,
        available_providers=["CUDAExecutionProvider", "CPUExecutionProvider"],
        active_provider="CPUExecutionProvider",
    )
    with pytest.raises(RuntimeError, match="fell back to CPUExecutionProvider"):
        ort_utils.createORTSession(_model_file(tmp_path))


def test_gpu_provider_active_does_not_warn(monkeypatch, tmp_path):
    ort_utils = _load_ort_utils(
        monkeypatch,
        available_providers=["DmlExecutionProvider", "CPUExecutionProvider"],
        active_provider="DmlExecutionProvider",
    )
    with warnings.catch_warnings():
        warnings.simplefilter("error")
        session = ort_utils.createORTSession(_model_file(tmp_path))
    assert session.get_providers() == ["DmlExecutionProvider"]
    assert ort_utils.get_last_provider() == "DmlExecutionProvider"


def test_cpu_only_environment_does_not_warn(monkeypatch, tmp_path):
    ort_utils = _load_ort_utils(
        monkeypatch,
        available_providers=["CPUExecutionProvider"],
        active_provider="CPUExecutionProvider",
    )
    with warnings.catch_warnings():
        warnings.simplefilter("error")
        session = ort_utils.createORTSession(_model_file(tmp_path))
    assert session.get_providers() == ["CPUExecutionProvider"]
