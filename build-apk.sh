#!/usr/bin/env bash
# Bygger DagensOrd.apk med JDK, Gradle og Android SDK fra en værktøjsmappe.
# Mappen angives med TOOLCHAIN eller i filen .toolchain-path (relativt til projektet); ellers bruges .toolchain.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
TC="$(cd "${TOOLCHAIN:-$(cat .toolchain-path 2>/dev/null || echo .toolchain)}" && pwd)"
export JAVA_HOME="$(find "$TC/jdk" -maxdepth 4 -type d -path '*Contents/Home' | head -1)"
export ANDROID_HOME="$TC/android-sdk" GRADLE_USER_HOME="$TC/gradle-home"
GRADLE="$(find "$TC/gradle-dist" -maxdepth 3 -type f -path '*/bin/gradle' | head -1)"
"$GRADLE" --no-daemon -p "$ROOT/android" :app:assembleRelease "$@"
cp "$ROOT/android/app/build/outputs/apk/release/app-release.apk" "$ROOT/DagensOrd.apk"
echo "Færdig: $ROOT/DagensOrd.apk"
