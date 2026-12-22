from PIL import Image

im = Image.open('assets/source/image1.jpeg')
# Crop top part (Amharic)
im.crop((50, 40, 420, 160)).save('assets/source/logo_top_amharic.png')
# Crop bottom part (English)
im.crop((50, 310, 420, 420)).save('assets/source/logo_bottom_english.png')
# Crop center (camel + VWDO)
im.crop((120, 140, 340, 320)).save('assets/source/logo_center_camel.png')
print("Cropped segments saved.")
