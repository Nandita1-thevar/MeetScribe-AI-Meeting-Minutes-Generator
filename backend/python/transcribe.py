import whisper
import sys

model = whisper.load_model("small")

audio_path = sys.argv[1]

result = model.transcribe(audio_path)

print(result["text"])