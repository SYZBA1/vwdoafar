from PIL import Image
import numpy as np

im = Image.open('assets/source/image1.jpeg').convert('RGB')
w, h = im.size
arr = np.array(im)

# Find bounding box of the circular logo (non-white pixels)
non_white = np.any(arr < 250, axis=2)
y_indices, x_indices = np.where(non_white)
top, bottom = y_indices.min(), y_indices.max()
left, right = x_indices.min(), x_indices.max()

print(f"Bounding box: left={left}, right={right}, top={top}, bottom={bottom}")
print(f"Width={right-left+1}, Height={bottom-top+1}")
cx = (left + right) / 2
cy = (top + bottom) / 2
rx = (right - left + 1) / 2
ry = (bottom - top + 1) / 2
print(f"Center=({cx}, {cy}), Radii=({rx}, {ry})")

# Sample colors
# Green ring: let's sample between top and center
green_samples = []
for y in range(top + 10, top + 60):
    for x in range(int(cx - 30), int(cx + 30)):
        r, g, b = arr[y, x]
        if g > r + 30 and g > b + 30: # green
            green_samples.append((r, g, b))

if green_samples:
    avg_green = np.mean(green_samples, axis=0)
    print(f"Sampled Green (R,G,B): {avg_green.astype(int)}, Hex: #{int(avg_green[0]):02x}{int(avg_green[1]):02x}{int(avg_green[2]):02x}")

# Let's sample the blue text 'VWDO' below center
blue_samples = []
for y in range(int(cy + 30), int(cy + 100)):
    for x in range(int(cx - 60), int(cx + 60)):
        r, g, b = arr[y, x]
        if b > r + 30 and b > g + 20: # blue
            blue_samples.append((r, g, b))

if blue_samples:
    avg_blue = np.mean(blue_samples, axis=0)
    print(f"Sampled Blue (R,G,B): {avg_blue.astype(int)}, Hex: #{int(avg_blue[0]):02x}{int(avg_blue[1]):02x}{int(avg_blue[2]):02x}")

# Let's sample the orange/gold camel
orange_samples = []
for y in range(int(cy - 60), int(cy + 30)):
    for x in range(int(cx - 60), int(cx + 60)):
        r, g, b = arr[y, x]
        if r > 180 and g > 100 and b < 80: # orange/gold
            orange_samples.append((r, g, b))

if orange_samples:
    avg_orange = np.mean(orange_samples, axis=0)
    print(f"Sampled Orange/Gold (R,G,B): {avg_orange.astype(int)}, Hex: #{int(avg_orange[0]):02x}{int(avg_orange[1]):02x}{int(avg_orange[2]):02x}")
