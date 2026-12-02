"""Runtime distributions share module paths: exactly one provider must be selected."""
from pathlib import Path
from packaging.markers import default_environment
from packaging.requirements import Requirement

ROOT = Path(__file__).resolve().parents[1]


def _selected(platform):
    environment = {**default_environment(), 'sys_platform': platform}
    requirements = []
    for filename in ('requirements-core.txt', 'requirements-windows-optional.txt'):
        for line in (ROOT / 'requirements' / filename).read_text().splitlines():
            line = line.strip()
            if not line or line.startswith('#'):
                continue
            requirement = Requirement(line)
            if requirement.marker is None or requirement.marker.evaluate(environment):
                requirements.append(requirement.name)
    return requirements


def test_exactly_one_onnx_runtime_distribution_per_platform():
    for platform, expected in [('win32', 'onnxruntime-directml'), ('linux', 'onnxruntime'), ('darwin', 'onnxruntime')]:
        selected = _selected(platform)
        assert [name for name in selected if name.startswith('onnxruntime')] == [expected]


def test_mediapipe_and_application_share_one_opencv_distribution():
    assert [name for name in _selected('win32') if name.startswith('opencv-')] == ['opencv-contrib-python']
