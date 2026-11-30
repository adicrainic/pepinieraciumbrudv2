#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STOREFRONT_DIR="$ROOT_DIR/pepinieraciumbrud-storefront"
ADMIN_DIR="$ROOT_DIR/pepinieraciumbrud-admin"
UPLOADS_SRC="$ROOT_DIR/pepinieraciumbrudshop/wp-content/uploads/2026/11"
DEMO_DIST="$ROOT_DIR/demo-dist"
DEMO_ZIP="$ROOT_DIR/pepinieraciumbrud-demo.zip"

echo "================================================================"
echo "🌿 Pepiniera Ciumbrud — Building Static Demo Package (Storefront + Admin)"
echo "================================================================"

# 1. Clean previous demo output
rm -rf "$DEMO_DIST" "$DEMO_ZIP"
mkdir -p "$DEMO_DIST"

# 2. Copy referenced catalog images into storefront public/demo-uploads
echo "→ Preparing catalog images..."
mkdir -p "$STOREFRONT_DIR/public/demo-uploads"
node -e '
const fs = require("fs");
const path = require("path");
const catalogText = fs.readFileSync(path.join(process.argv[1], "data/demoCatalog.ts"), "utf8");
const matches = catalogText.match(/\/demo-uploads\/([^"'\''\s]+)/g) || [];
const uniqueFiles = new Set(matches.map(m => m.replace("/demo-uploads/", "")));
let copied = 0;
for (const file of uniqueFiles) {
  const src = path.join(process.argv[2], file);
  const dest = path.join(process.argv[1], "public/demo-uploads", file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    copied++;
  }
}
console.log(`  Copied ${copied} product & category photos into public/demo-uploads/`);
' "$STOREFRONT_DIR" "$UPLOADS_SRC"

# 3. Generate static Storefront with NUXT_PUBLIC_DEMO_MODE=true
echo "→ Building static Storefront (nuxt generate)..."
cd "$STOREFRONT_DIR"
NUXT_PUBLIC_DEMO_MODE=true npm run generate

# Copy Storefront static output to demo-dist
cp -r "$STOREFRONT_DIR/.output/public/." "$DEMO_DIST/"

# Clean temporary demo-uploads from storefront source tree
rm -rf "$STOREFRONT_DIR/public/demo-uploads"

# 4. Build static Admin Panel under /admin/ with VITE_DEMO_MODE=true
echo "→ Building static Admin Panel (vite build --base=/admin/)..."
cd "$ADMIN_DIR"
VITE_DEMO_MODE=true VITE_BASE_PATH=/admin/ VITE_STOREFRONT_URL=/ npm run build

mkdir -p "$DEMO_DIST/admin"
cp -r "$ADMIN_DIR/dist/." "$DEMO_DIST/admin/"

# 5. Add Apache .htaccess & PHP fallback router for free shared hosting providers
echo "→ Adding shared-hosting .htaccess & PHP fallback routers..."

cat << 'EOF' > "$DEMO_DIST/.htaccess"
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Serve existing files and directories directly
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # Route /admin/* SPA requests to /admin/index.html
  RewriteRule ^admin/(.*)$ /admin/index.html [L]

  # Route all other Storefront SPA requests to /index.html
  RewriteRule ^ /index.html [L]
</IfModule>

# Fallback if mod_rewrite is not active
FallbackResource /index.html
ErrorDocument 404 /index.html
EOF

cat << 'EOF' > "$DEMO_DIST/admin/.htaccess"
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /admin/

  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  RewriteRule ^ index.html [L]
</IfModule>
FallbackResource /admin/index.html
ErrorDocument 404 /admin/index.html
EOF

# Add a lightweight index.php router in case the free PHP host prioritizes index.php or disables .htaccess
cat << 'EOF' > "$DEMO_DIST/router.php"
<?php
/**
 * Optional PHP router for local testing (`php -S localhost:8080 router.php`)
 * or free PHP hosting environments.
 */
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$file = __DIR__ . $uri;

if ($uri !== '/' && file_exists($file) && !is_dir($file)) {
    return false;
}

if (is_dir($file) && file_exists(rtrim($file, '/') . '/index.html')) {
    readfile(rtrim($file, '/') . '/index.html');
    exit;
}

if (strpos($uri, '/admin') === 0) {
    readfile(__DIR__ . '/admin/index.html');
    exit;
}

readfile(__DIR__ . '/index.html');
EOF

# 6. Create a ready-to-upload ZIP archive
echo "→ Packaging demo-dist into pepinieraciumbrud-demo.zip..."
cd "$DEMO_DIST"
if command -v zip >/dev/null 2>&1; then
  zip -rq "$DEMO_ZIP" . -x "*.DS_Store"
else
  python3 -c '
import os, zipfile, sys
dist_dir, zip_path = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, _, files in os.walk(dist_dir):
        for f in files:
            full = os.path.join(root, f)
            rel = os.path.relpath(full, dist_dir)
            zf.write(full, rel)
' "$DEMO_DIST" "$DEMO_ZIP"
fi

echo "================================================================"
echo "✅ Demo Build Complete!"
echo "   • Folder:  $DEMO_DIST"
echo "   • Archive: $DEMO_ZIP ($(du -sh "$DEMO_ZIP" | cut -f1))"
echo "   • Preview locally: php -S localhost:8080 -t demo-dist demo-dist/router.php"
echo "================================================================"
