import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

import cloudinary.uploader
from django.conf import settings

media_root = str(settings.MEDIA_ROOT)
exts = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
count = 0

for folder, _, files in os.walk(media_root):
    for f in files:
        name, ext = os.path.splitext(f)
        if ext.lower() not in exts:
            continue
        full = os.path.join(folder, f)
        rel = os.path.relpath(full, media_root)
        public_id = os.path.splitext(rel)[0].replace(os.sep, "/")
        try:
            cloudinary.uploader.upload(
                full, public_id=public_id, overwrite=True, resource_type="image"
            )
            count += 1
            print("uploaded:", public_id)
        except Exception as e:
            print("FAILED:", rel, e)

print("Done.", count, "files uploaded")