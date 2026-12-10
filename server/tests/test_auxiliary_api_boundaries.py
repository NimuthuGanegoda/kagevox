import io
import zipfile

import pytest
from fastapi import HTTPException

from restapi import MMVC_Rest_FishSpeech as fish
from restapi import MMVC_Rest_Haru as haru
from restapi import MMVC_Rest_LocalModels as models


def test_fish_url_rejects_arbitrary_remote_targets(monkeypatch):
    monkeypatch.setattr(fish, 'DEFAULT_FISH_SPEECH_URL', 'http://127.0.0.1:8080')
    for url in ('https://example.com', 'http://169.254.169.254', 'http://localhost.evil.test', 'file:///etc/passwd'):
        with pytest.raises(HTTPException) as error:
            fish._normalize_local_fish_url(url)
        assert error.value.status_code == 400


def test_fish_url_accepts_loopback_or_explicit_config(monkeypatch):
    monkeypatch.setattr(fish, 'DEFAULT_FISH_SPEECH_URL', 'https://speech.example.com/api')
    for url in ('http://127.0.0.1:8080', 'http://localhost:8080', 'http://[::1]:8080', 'https://speech.example.com/api'):
        assert fish._normalize_local_fish_url(url) == url
    with pytest.raises(HTTPException):
        fish._normalize_local_fish_url('https://speech.example.com/other')
    for url in ('http://user:password@localhost:8080', 'http://localhost:abc', 'http://localhost:8080#fragment', 'http://localhost:8080?target=remote'):
        with pytest.raises(HTTPException):
            fish._normalize_local_fish_url(url)


def test_voice_reference_symlink_cannot_escape_configured_folder(tmp_path, monkeypatch):
    refs = tmp_path / 'refs'
    refs.mkdir()
    outside = tmp_path / 'private.wav'
    outside.write_bytes(b'private audio')
    (refs / 'escaped.wav').symlink_to(outside)
    (refs / 'real.wav').write_bytes(b'real audio')
    monkeypatch.setattr(fish, '_candidate_reference_dirs', lambda: [refs])
    entries, _, _ = fish.scan_voice_references()
    assert [entry['filename'] for entry in entries] == ['real.wav']


def test_model_scan_and_zip_do_not_export_external_symlinks(tmp_path, monkeypatch):
    root = tmp_path / 'models'
    root.mkdir()
    outside = tmp_path / 'private.vrm'
    outside.write_bytes(b'private data')
    (root / 'escaped.vrm').symlink_to(outside)
    avatar = root / 'avatar'
    avatar.mkdir()
    (avatar / 'avatar.model3.json').write_text('{}')
    (avatar / 'texture.png').write_bytes(b'actual model asset')
    (avatar / 'private.png').symlink_to(outside)
    monkeypatch.setattr(models, '_candidate_model_dirs', lambda: [root])
    entries, _, _ = models.scan_local_models()
    assert [entry['filename'] for entry in entries] == ['avatar']
    with zipfile.ZipFile(io.BytesIO(models._pack_folder_to_zip_bytes(avatar))) as archive:
        assert 'avatar/texture.png' in archive.namelist()
        assert 'avatar/private.png' not in archive.namelist()


def test_live2d_scan_really_stops_at_two_levels(tmp_path):
    deep = tmp_path / 'one' / 'two' / 'three'
    deep.mkdir(parents=True)
    (deep / 'hidden.model3.json').write_text('{}')
    assert not models._folder_has_live2d(tmp_path)
    (deep.parent / 'visible.model3.json').write_text('{}')
    assert models._folder_has_live2d(tmp_path)


def test_reference_sidecar_does_not_read_a_symlink(tmp_path):
    audio = tmp_path / 'voice.wav'
    audio.write_bytes(b'audio')
    private = tmp_path / 'secret'
    private.write_text('private transcript')
    audio.with_suffix('.txt').symlink_to(private)
    assert fish._infer_name_and_transcript(audio) == ('voice', '')


def test_haru_url_rejects_arbitrary_remote_targets(monkeypatch):
    monkeypatch.setattr(haru, 'DEFAULT_HARU_URL', 'http://127.0.0.1:8998')
    for url in ('https://example.com', 'http://169.254.169.254', 'http://localhost.evil.test', 'file:///etc/passwd'):
        with pytest.raises(HTTPException) as error:
            haru._normalize_local_haru_url(url)
        assert error.value.status_code == 400


def test_haru_url_and_session_id_validation(monkeypatch):
    monkeypatch.setattr(haru, 'DEFAULT_HARU_URL', 'https://haru.example.com')
    for url in ('http://127.0.0.1:8998', 'http://localhost:8998', 'http://[::1]:8998', 'https://haru.example.com'):
        assert haru._normalize_local_haru_url(url) == url
    with pytest.raises(HTTPException):
        haru._normalize_local_haru_url('https://haru.example.com/other')
    assert haru._validate_haru_session_id('abc_123-XYZ') == 'abc_123-XYZ'
    for bad_id in ('', '../escape', 'id&extra=1', 'a b', 'x' * 129):
        with pytest.raises(HTTPException) as error:
            haru._validate_haru_session_id(bad_id)
        assert error.value.status_code == 400
