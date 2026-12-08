# Renders assets/pathways/*.svg to 2x PNGs for slides and posts. Needs Playwright + Chrome and a local
# server on :8080 serving the repo root (python3 -m http.server 8080). Run after build-diagrams.mjs.
import asyncio, glob, os, re
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(__file__), '..')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width": 1200, "height": 900}, device_scale_factor=2)
        for f in sorted(glob.glob(os.path.join(ROOT, 'assets/pathways/*.svg'))):
            n = os.path.basename(f)[:-4]
            await pg.set_content(f'<body style="margin:0"><img id=i src="http://localhost:8080/assets/pathways/{n}.svg" width=1200 style="display:block"></body>')
            await pg.wait_for_timeout(600)
            await (await pg.query_selector('#i')).screenshot(path=os.path.join(ROOT, f'assets/pathways/{n}.png'))
            print('png', n)
        await b.close()
asyncio.run(main())
