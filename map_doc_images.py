import zipfile
import xml.etree.ElementTree as ET
import os

docx_path = r"C:\Users\SAMI\Downloads\Telegram Desktop\VWDO profile New.docx"
with zipfile.ZipFile(docx_path, 'r') as z:
    doc_xml = z.read('word/document.xml').decode('utf-8')
    rels_xml = z.read('word/_rels/document.xml.rels').decode('utf-8')

# parse rels to map rId -> target filename
rels_root = ET.fromstring(rels_xml)
rid_to_file = {}
for rel in rels_root:
    rid = rel.attrib.get('Id')
    target = rel.attrib.get('Target')
    if target and target.startswith('media/'):
        rid_to_file[rid] = os.path.basename(target)

# Let's inspect paragraphs with their nearby image rIds
root = ET.fromstring(doc_xml)
ns = {
    'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
    'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
    'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
}

print(f"Total mappings: {len(rid_to_file)}")

# Walk through paragraphs
for p in root.iter('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}p'):
    texts = [t.text for t in p.iter('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}t') if t.text]
    full_text = " ".join(texts).strip()
    blips = p.findall('.//{http://schemas.openxmlformats.org/drawingml/2006/main}blip')
    if blips:
        for b in blips:
            embed = b.attrib.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed')
            fname = rid_to_file.get(embed, 'unknown')
            print(f"IMAGE: {fname} (rId: {embed}) near text: {full_text[:80]}")
    elif full_text and any(h in full_text for h in ['1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.', '9.', '10.', '11.', '12.', '13.', '14.', '15.', '16.', 'Our Future', 'Relief', 'Compassion', 'Disability', 'Asgefen', 'Komame']):
        print(f"HEADING: {full_text}")
