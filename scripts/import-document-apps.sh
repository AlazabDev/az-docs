#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(git rev-parse --show-toplevel)"
[[ "$(git branch --show-current)" == "integration/unified-docs" ]] || { echo "Wrong branch"; exit 1; }
[[ -z "$(git status --porcelain)" ]] || { echo "Working tree not clean"; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for spec in 'az-teamdocs:teamdocs:793b576682159f7f15e6de5a505cbf9584c3ecde' 'docs-signer:signer:a58366ff958936b423a001018be34bb362f413a7' 'az-pdf:pdf:48f6cb0eff13086a1de98f4ca4f73d3795826935'; do
  IFS=: read -r source dest sha <<< "$spec"
  [[ ! -e "apps/$dest" ]] || { echo "Destination already exists: apps/$dest"; exit 1; }
  git clone --no-checkout "https://github.com/AlazabDev/$source.git" "$tmp/$source"
  git -C "$tmp/$source" cat-file -e "$sha^{commit}"
  mkdir -p "$tmp/export/$dest"
  git -C "$tmp/$source" archive "$sha" | tar -xf - -C "$tmp/export/$dest"
  # Environment configuration is supplied separately, not copied.
  find "$tmp/export/$dest" -type f \( -name '.env' -o -name '.env.local' -o -name '.env.production' -o -name '.env.development' \) -delete
  git -C "$tmp/$source" ls-tree -r "$sha" > "$tmp/$dest.manifest"
done
mkdir -p apps docs/integration/source-manifests
for dest in teamdocs signer pdf; do
  mv "$tmp/export/$dest" "apps/$dest"
  cp "$tmp/$dest.manifest" "docs/integration/source-manifests/$dest.txt"
done
git add -f apps/teamdocs apps/signer apps/pdf docs/integration/source-manifests
git diff --cached --stat
git commit -m "feat: import pinned document applications into az-docs"
echo "Snapshot import completed. Review and test before pushing or merging."
