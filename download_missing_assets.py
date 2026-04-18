import os
import re
import urllib.request
import urllib.parse
from pathlib import Path

BASE_URL = "https://www.portfoliobyshruti.com/"
PROJECT_DIR = Path("/home/mehmoodahmed575758/Anti gravity/shruti-portfolio-clone")

# find all js files
js_files = list(PROJECT_DIR.glob("js/*.js"))

asset_paths = set()

# regex to find assets paths like 'assets/Something.png' or `assets/Load Animation Stickers/${file}`
# For loader.js, the array is hardcoded, so let's just add those manually or parse the array.
for file in js_files:
    content = file.read_text()
    # match standard strings like "assets/..." or 'assets/...'
    matches = re.findall(r"['\"](assets/[^'\"]+)['\"]", content)
    asset_paths.update(matches)

# Add loader.js stickers manually using the array from loader.js
loader_stickers = [
    '1.png', '2.png', '3.png', '4.png', '5.png',
    '6.png', '7.png', '8.png', '9.png', '10.png',
    '11.png', '12.png', '13.png', '14.png', '15.png',
    '16.png', 'sticker 3.png', 'sticker 4.png',
    'sticker 5.png', 'sticker 6.png', 'sticker 7.png',
    'sticker 8.png', 'Sticker.png', 'chai me 2.png',
]
for sticker in loader_stickers:
    asset_paths.add(f"assets/Load Animation Stickers/{sticker}")

# Iterate over all paths and download them
for asset_path in asset_paths:
    # remove any query params for the local filename
    local_path = asset_path.split('?')[0]
    local_file = PROJECT_DIR / local_path
    
    # URL encode the path properly (split by / and encode each part)
    url_parts = asset_path.split('/')
    encoded_parts = [urllib.parse.quote(part) for part in url_parts]
    encoded_path = '/'.join(encoded_parts)
    
    download_url = BASE_URL + encoded_path
    
    if not local_file.exists():
        print(f"Downloading {download_url} to {local_file}")
        local_file.parent.mkdir(parents=True, exist_ok=True)
        try:
            # Need user agent because some servers block python urllib
            req = urllib.request.Request(
                download_url, 
                data=None, 
                headers={'User-Agent': 'Mozilla/5.0'}
            )
            with urllib.request.urlopen(req) as response, open(local_file, 'wb') as out_file:
                out_file.write(response.read())
        except Exception as e:
            print(f"Failed to download {asset_path}: {e}")
