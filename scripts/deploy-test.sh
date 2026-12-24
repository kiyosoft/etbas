#!/bin/sh
# Publishes dist to the gh-pages branch as a single commit.
set -e
url=$(git remote get-url origin); name=$(git config user.name); email=$(git config user.email)
rm -rf dist/.git
cd dist
git init -q -b gh-pages
git config user.name "$name"; git config user.email "$email"
git add -A
git commit -q -m "Publish test site"
git push -q -f "$url" gh-pages
rm -rf .git
