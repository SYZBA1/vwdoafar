from PIL import Image
import numpy as np

img = Image.open(r'C:/Users/SAMI/.gemini/antigravity/brain/a597979f-e10c-48a8-baf7-aeff6296ee97/.user_uploaded/media_1795606162531_ac9e9ebf.png')
print('Size:', img.size)
arr = np.array(img)

# Sample top bar color (around y=15)
top_bar_color = arr[15, img.size[0]//2]
print('Top bar color (RGB):', top_bar_color[:3], 'Hex: #%02x%02x%02x' % tuple(top_bar_color[:3]))

# Sample header / hero background (around y=100)
bg_color = arr[100, 50]
print('Hero bg color (RGB):', bg_color[:3], 'Hex: #%02x%02x%02x' % tuple(bg_color[:3]))

# Arrow buttons at bottom left (around y=725, x=36)
print('Arrow button color approx:', arr[725, 36][:3], 'Hex: #%02x%02x%02x' % tuple(arr[725, 36][:3]))
