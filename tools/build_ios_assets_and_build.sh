#!/usr/bin/env bash
set -e

###
# CONFIG
###

# Relative paths
APP_CONFIG="./app.json"          # or app.config.json/js if you use that
ASSETS_DIR="./assets"
ICON_SOURCE="$ASSETS_DIR/icon.png"     # base 1024x1024 icon file
IOS_ICON_DIR="./ios-icon-output"       # generated icon variants
SCREENSHOTS_DIR="./store-screenshots"  # placeholder directory for screenshots

# iOS build profile name from eas.json
EAS_PROFILE="production"

###
# 1. Bump version in app.json (expo.version + expo.ios.buildNumber)
#    - Increments patch version: 1.0.0 -> 1.0.1
#    - Increments buildNumber: "1" -> "2"
###

echo "==> Bumping app version in $APP_CONFIG"

if [ ! -f "$APP_CONFIG" ]; then
  echo "ERROR: $APP_CONFIG not found. Adjust APP_CONFIG path in script."
  exit 1
fi

# Extract current version and buildNumber using node
CURRENT_VERSION=$(node - <<'EOF'
const fs = require('fs');
const path = process.argv[1];
const config = JSON.parse(fs.readFileSync(path, 'utf8'));
console.log(config.expo.version || '1.0.0');
EOF
"$APP_CONFIG")

CURRENT_BUILD_NUMBER=$(node - <<'EOF'
const fs = require('fs');
const path = process.argv[1];
const config = JSON.parse(fs.readFileSync(path, 'utf8'));
console.log(config.expo.ios && config.expo.ios.buildNumber ? config.expo.ios.buildNumber : '1');
EOF
"$APP_CONFIG")

echo "Current version: $CURRENT_VERSION"
echo "Current iOS buildNumber: $CURRENT_BUILD_NUMBER"

# Bump patch version
IFS='.' read -r MAJOR MINOR PATCH <<< "$CURRENT_VERSION"
PATCH=$((PATCH + 1))
NEW_VERSION="$MAJOR.$MINOR.$PATCH"

# Bump buildNumber
NEW_BUILD_NUMBER=$((CURRENT_BUILD_NUMBER + 1))

echo "New version: $NEW_VERSION"
echo "New iOS buildNumber: $NEW_BUILD_NUMBER"

# Write updated values back
node - <<'EOF'
const fs = require('fs');
const path = process.argv[1];
const version = process.argv[2];
const buildNumber = process.argv[3];

const config = JSON.parse(fs.readFileSync(path, 'utf8'));
config.expo = config.expo || {};
config.expo.version = version;
config.expo.ios = config.expo.ios || {};
config.expo.ios.buildNumber = String(buildNumber);

fs.writeFileSync(path, JSON.stringify(config, null, 2));
EOF
"$APP_CONFIG" "$NEW_VERSION" "$NEW_BUILD_NUMBER"

echo "==> Updated $APP_CONFIG with version $NEW_VERSION and buildNumber $NEW_BUILD_NUMBER"

###
# 2. Generate iOS icons from base icon.png using sharp-cli (requires sharp)
#    If you don't use sharp, replace with your own pipeline (ImageMagick, etc.)
###

echo "==> Generating iOS app icons from $ICON_SOURCE"

if [ ! -f "$ICON_SOURCE" ]; then
  echo "WARNING: Base icon $ICON_SOURCE not found. Skipping icon generation."
else
  mkdir -p "$IOS_ICON_DIR"

  # Typical iOS icon sizes, you can extend if needed
  SIZES=("20" "29" "40" "60" "76" "83.5" "1024")

  for SIZE in "${SIZES[@]}"; do
    OUT="$IOS_ICON_DIR/Icon-${SIZE}.png"
    echo " - Creating $OUT"
    npx sharp-cli "$ICON_SOURCE" resize $SIZE $SIZE --withoutEnlargement -o "$OUT"
  done

  echo "==> iOS icons written to $IOS_ICON_DIR"
  echo "   (You still need to put these into Xcode asset catalog once.)"
fi

###
# 3. Prepare screenshots directory (placeholder)
###

echo "==> Ensuring screenshots directory exists"
mkdir -p "$SCREENSHOTS_DIR"
echo "Place your designed App Store screenshots here: $SCREENSHOTS_DIR"

###
# 4. Trigger EAS iOS build
###

echo "==> Starting EAS iOS build with profile '$EAS_PROFILE' (non-interactive)"

eas build --platform ios --profile "$EAS_PROFILE"

echo "==> Done. Check the EAS dashboard for build status and download links."
