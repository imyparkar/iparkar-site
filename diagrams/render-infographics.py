# Renders diagrams/out/<name>.html to assets/pathways/<name>.png (2x), .webp (for the site) and .pdf (vector).
# Needs Playwright + Chrome with Inter and Source Serif 4 installed locally. Run after infographics.mjs.
import asyncio, glob, os, sys
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
only = sys.argv[1:]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for f in sorted(glob.glob(os.path.join(ROOT, 'diagrams/out/*.html'))):
            n = os.path.basename(f)[:-5]
            if only and n not in only: continue
            pg = await b.new_page(viewport={"width": 1600, "height": 1000}, device_scale_factor=2)
            await pg.goto('file://' + f); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(500)
            el = await pg.query_selector('#sheet'); box = await el.bounding_box()
            png = os.path.join(ROOT, f'assets/pathways/{n}.png')
            await el.screenshot(path=png)
            Image.open(png).convert('RGB').save(png.replace('.png', '.webp'), 'WEBP', quality=88, method=6)
            await pg.pdf(path=png.replace('.png', '.pdf'), width=f"{box['width']}px", height=f"{box['height']+2}px", print_background=True, page_ranges='1')
            print(n, int(box['width']), int(box['height']))
            await pg.close()
        await b.close()
asyncio.run(main())
