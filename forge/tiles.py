"""Regenerate only tile occupancy, never the image data. Run beside ../effects."""
import base64
import json
from pathlib import Path
from PIL import Image
root=Path(__file__).absolute().parent
rows=[]
for n in range(49):
    with Image.open(root.parent/'effects'/'media'/f'turn{n}.webp') as im:
        assert im.size==(672,672)
        alpha=im.getchannel('A')
    bits=bytearray(221)
    tiles=0
    for i in range(42*42):
        x,y=i%42*16,i//42*16
        if alpha.crop((x,y,x+16,y+16)).getbbox():
            bits[i//8]|=1<<(i%8)
            tiles+=1
    assert 0 < tiles <= 32*29
    rows.append(base64.b64encode(bits).decode())
(root/'tiles.js').write_text('// Alpha coverage of the 49 unmodified 672 px WebP files. See tiles.py.\nconst TILE_MAP='+json.dumps(rows,indent=1)+';\n')
