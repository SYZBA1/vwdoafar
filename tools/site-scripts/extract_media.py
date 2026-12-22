import zipfile
import os
from PIL import Image

docx_path = r"C:\Users\SAMI\Downloads\Telegram Desktop\VWDO profile New.docx"
output_dir = r"c:\Users\SAMI\Desktop\COdE's\vwdoafar\assets\source"
os.makedirs(output_dir, exist_ok=True)

with zipfile.ZipFile(docx_path, 'r') as z:
    media_files = [f for f in z.namelist() if f.startswith('word/media/')]
    print(f"Total media files found: {len(media_files)}")
    for f in media_files:
        filename = os.path.basename(f)
        target = os.path.join(output_dir, filename)
        with open(target, 'wb') as out_f:
            out_f.write(z.read(f))
        
        try:
            im = Image.open(target)
            print(f"{filename}: format={im.format}, size={im.size}, mode={im.mode}")
        except Exception as e:
            print(f"{filename}: error {e}")
