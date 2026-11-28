"""
Membuat file suara voice-over per narasi -> public/audio/s01.mp3 ... s20.mp3

Pemakaian:
    pip install edge-tts
    python scripts/generate_voice.py            # gratis (Microsoft Edge TTS)
    python scripts/generate_voice.py --force    # timpa file yang sudah ada

Opsi suara yang lebih beragam (Google Cloud TTS, perlu akun + kredensial):
    pip install google-cloud-texttospeech
    set TTS_PROVIDER=google   (Windows)   /   export TTS_PROVIDER=google  (Mac/Linux)
    python scripts/generate_voice.py

Catatan: Edge TTS hanya punya SATU suara perempuan Indonesia (id-ID-GadisNeural).
Agar tiga tokoh terdengar berbeda, tiap tokoh diberi pitch dan kecepatan berbeda.
Pembagian narasi ke Syifa/Talitha/Nadya mengikuti kolom "speaker" di src/script.json.
"""
import asyncio
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SEGMENTS = json.loads((ROOT / "src" / "script.json").read_text(encoding="utf-8"))
OUT = ROOT / "public" / "audio"
OUT.mkdir(parents=True, exist_ok=True)

PROVIDER = os.environ.get("TTS_PROVIDER", "edge").lower()
FORCE = "--force" in sys.argv

# --- Edge TTS (gratis) ---
EDGE = {
    "syifa":   {"voice": "id-ID-GadisNeural", "rate": "+0%",  "pitch": "+0Hz"},   # ramah, jelas
    "talitha": {"voice": "id-ID-GadisNeural", "rate": "-6%",  "pitch": "-14Hz"},  # lebih rendah, tenang
    "nadya":   {"voice": "id-ID-GadisNeural", "rate": "+5%",  "pitch": "+14Hz"},  # lebih tinggi, lugas
}

# --- Google Cloud TTS (opsional) ---
# Cek jenis kelamin suara di konsol Google sebelum dipakai; ganti nama suara bila perlu.
GOOGLE = {
    "syifa":   {"name": "id-ID-Wavenet-A",  "rate": 1.00, "pitch": 0.0},
    "talitha": {"name": "id-ID-Wavenet-D",  "rate": 0.97, "pitch": -1.0},
    "nadya":   {"name": "id-ID-Standard-A", "rate": 1.03, "pitch": 2.0},
}


async def edge_one(seg):
    import edge_tts

    cfg = EDGE[seg["speaker"]]
    com = edge_tts.Communicate(seg["text"], cfg["voice"], rate=cfg["rate"], pitch=cfg["pitch"])
    await com.save(str(OUT / f'{seg["id"]}.mp3'))


def google_one(seg):
    from google.cloud import texttospeech

    cfg = GOOGLE[seg["speaker"]]
    client = texttospeech.TextToSpeechClient()
    resp = client.synthesize_speech(
        input=texttospeech.SynthesisInput(text=seg["text"]),
        voice=texttospeech.VoiceSelectionParams(language_code="id-ID", name=cfg["name"]),
        audio_config=texttospeech.AudioConfig(
            audio_encoding=texttospeech.AudioEncoding.MP3,
            speaking_rate=cfg["rate"],
            pitch=cfg["pitch"],
        ),
    )
    (OUT / f'{seg["id"]}.mp3').write_bytes(resp.audio_content)


async def main():
    for seg in SEGMENTS:
        target = OUT / f'{seg["id"]}.mp3'
        if target.exists() and not FORCE:
            print(f'lewati  {seg["id"]} (sudah ada)')
            continue
        print(f'buat    {seg["id"]}  [{seg["speaker"]}]')
        if PROVIDER == "google":
            google_one(seg)
        else:
            await edge_one(seg)
    print("selesai ->", OUT)


if __name__ == "__main__":
    asyncio.run(main())
