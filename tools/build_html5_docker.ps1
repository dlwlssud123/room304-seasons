param(
    [string]$Image = "room304-bob:25",
    [ValidateSet("release", "debug")]
    [string]$Variant = "release"
)
$ErrorActionPreference = "Stop"
$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$Dockerfile = Join-Path $Root "../CosmoHacks/tools/Dockerfile.bob"
$Bob = Join-Path $PSScriptRoot "bob.jar"
$Version = "6e41e89fcfe6b560631b4387edbe3740c398f73c"

Push-Location $Root
try {
    & node tools/export_data.mjs
    if ($LASTEXITCODE -ne 0) { throw "Data export failed" }
    & python tools/font_check.py
    if ($LASTEXITCODE -ne 0) { throw "Font generation failed" }
    & python tools/make_room_art.py
    if ($LASTEXITCODE -ne 0) { throw "Room art generation failed" }
    & pandoc lua tests/run.lua
    if ($LASTEXITCODE -ne 0) { throw "Lua tests failed" }
    & pandoc lua tests/gui.lua
    if ($LASTEXITCODE -ne 0) { throw "GUI tests failed" }

    if (-not (Test-Path -LiteralPath $Bob)) {
        & curl.exe -fsSL "https://d.defold.com/archive/$Version/bob/bob.jar" -o "$Bob.part"
        if ($LASTEXITCODE -ne 0) { throw "Failed to download Defold 1.14.2 bob.jar" }
        Move-Item -LiteralPath "$Bob.part" -Destination $Bob
    }
    $ErrorActionPreference = "Continue"
    & docker image inspect $Image 2>&1 | Out-Null
    $BuildImage = $LASTEXITCODE -ne 0
    $ErrorActionPreference = "Stop"
    if ($BuildImage) {
        Get-Content -Raw -LiteralPath $Dockerfile | & docker build -t $Image -
        if ($LASTEXITCODE -ne 0) { throw "Image build failed" }
    }
    # Mount only resources used by Bob. Never mount .env or the authoring workspace.
    $Dist = Join-Path $Root "dist"
    New-Item -ItemType Directory -Force -Path $Dist | Out-Null
    & docker run --rm -v "${Root}/game:/work/game" -v "${Bob}:/work/bob.jar:ro" -v "${Dist}:/work/dist" -w /work $Image java -jar /work/bob.jar --root /work/game --platform wasm-web --bundle-output /work/dist --variant $Variant resolve build bundle
    if ($LASTEXITCODE -ne 0) { throw "Bob bundle failed" }
    $Bundle = Join-Path $Dist "Room304"
    if (-not (Test-Path -LiteralPath (Join-Path $Bundle "index.html"))) { throw "Missing Room304/index.html" }
    Copy-Item -LiteralPath "assets-src/fonts/OFL.txt", "assets-src/fonts/OFL-gowundodum.txt", "assets-src/fonts/OFL-nanumpenscript.txt", "CREDITS.md" -Destination $Bundle
    Write-Host "Bundle: $Bundle"
} finally {
    Pop-Location
}
