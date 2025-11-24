#!/bin/bash

# Build the project first
echo "Building project..."
npm run build

# Create a demo directory
rm -rf demo-output
mkdir -p demo-output

# Run the tool on the example file using Google Translate (default)
# Note: This requires internet connection
echo "Running locale-builder on examples/en.json using Google Translate..."
node dist/cli.js translate examples/en.json --target es --output demo-output

echo "Running locale-builder on examples/en.yaml using Google Translate..."
node dist/cli.js translate examples/en.yaml --target de --output demo-output

echo "Running locale-builder on examples/en.ts using Google Translate..."
node dist/cli.js translate examples/en.ts --target it --output demo-output

echo "Done! Checking output..."
echo "--- demo-output/es.json ---"
cat demo-output/es.json
echo ""
echo "--- demo-output/de.yaml ---"
cat demo-output/de.yaml
echo ""
echo "--- demo-output/it.ts ---"
cat demo-output/it.ts

# Also run with Mock to verify structure preservation for non-strings if we add some
echo ""
echo "Creating mixed content file..."
echo '{ "hello": "world", "count": 42, "flag": true }' > demo-output/mixed.json

echo "Running locale-builder on mixed.json with Mock..."
node dist/cli.js translate demo-output/mixed.json --target fr --output demo-output --mock

echo "--- demo-output/fr.json ---"
cat demo-output/fr.json
