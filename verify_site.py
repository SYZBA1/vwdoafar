import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]
print(f"Checking {len(html_files)} HTML files...")

all_ok = True
for hf in sorted(html_files):
    with open(hf, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # check img src
    img_srcs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content)
    missing_imgs = [s for s in img_srcs if not s.startswith(('http', 'data:')) and not os.path.exists(s)]
    
    # check local hrefs
    hrefs = re.findall(r'<a[^>]+href=["\']([^"\']+)["\']', content)
    local_hrefs = [h.split('#')[0].split('?')[0] for h in hrefs if not h.startswith(('http', 'mailto:', 'tel:', '#', 'javascript:')) and h != '']
    missing_links = [h for h in local_hrefs if h and not os.path.exists(h)]

    status = "OK" if not missing_imgs and not missing_links else "ISSUE"
    if status != "OK":
        all_ok = False
    print(f"[{status}] {hf}: {len(img_srcs)} imgs, {len(local_hrefs)} links | Missing imgs: {missing_imgs} | Missing links: {missing_links}")

if all_ok:
    print("\n🎉 ALL HTML FILES, IMAGES, AND LINKS ARE 100% VALID!")
else:
    print("\n⚠️ Some files have missing links or images.")
