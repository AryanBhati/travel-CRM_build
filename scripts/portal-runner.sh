#!/usr/bin/env bash
set -euo pipefail

mode="${1:-full}"
portal="${PORTAL:-operations}"
portal_dir="portals/${portal}"

if [[ "${mode}" == "list" ]]; then
  find portals -mindepth 1 -maxdepth 1 -type d -exec basename {} \; | sort
  exit 0
fi

if [[ ! -d "${portal_dir}" ]]; then
  echo "Unknown portal: ${portal}" >&2
  echo "Run: npm run portals:list" >&2
  exit 1
fi

case "${mode}" in
  client)
    npm --prefix "${portal_dir}/client" run dev
    ;;
  server)
    npm --prefix "${portal_dir}/server" run dev
    ;;
  full)
    npx concurrently "npm --prefix ${portal_dir}/server run dev" "npm --prefix ${portal_dir}/client run dev"
    ;;
  *)
    echo "Invalid mode: ${mode}" >&2
    echo "Use one of: list, client, server, full" >&2
    exit 1
    ;;
esac
