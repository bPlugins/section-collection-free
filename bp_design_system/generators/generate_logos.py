#!/usr/bin/env python3
"""bPlugins logo variants — primary, reverse, and monochrome white."""
import os, re
import xml.dom.minidom

SRC_LOGO = "/Users/hayat/Studio/bplugins-v2/wp-content/uploads/2025/05/logo-2-dark.svg"
ODIR = "/Users/hayat/Studio/bplugins-v2/material_design/logo"
os.makedirs(ODIR, exist_ok=True)

src = open(SRC_LOGO).read()
paths = re.findall(r"<path[^>]*/>", src)
assert len(paths) == 11
MARK = "\n  ".join(paths[:2])
WORD_DARK = "\n  ".join(paths[2:])
WORD_WHITE = WORD_DARK.replace("#101828", "#FFFFFF")
MARK_MONO = MARK.replace('fill="#146EF5"', 'fill="#FFFFFF"').replace(
    'fill="#FF7A00"', 'fill="#FFFFFF" fill-opacity="0.5"')

def logo(title, mark, word):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 40">\n'
            f'  <title>{title}</title>\n  {mark}\n  {word}\n</svg>\n')

FILES = {
    "logo-primary.svg": logo("bPlugins logo — primary, for light backgrounds", MARK, WORD_DARK),
    "logo-reverse.svg": logo("bPlugins logo — reverse, for dark backgrounds", MARK, WORD_WHITE),
    "logo-mono-white.svg": logo("bPlugins logo — monochrome white, for gradients and photos",
                                MARK_MONO, WORD_WHITE),
}
for name, content in FILES.items():
    path = os.path.join(ODIR, name)
    open(path, "w").write(content)
    xml.dom.minidom.parse(path)
    print(f"wrote logo/{name} ({len(content)/1024:.0f} KB)")
print("done, all valid XML")
