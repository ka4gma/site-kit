# Instala o Site Kit no Windows: clona (ou atualiza) o repositório e copia as skills para o Claude Code.
# Uso (PowerShell):  irm https://raw.githubusercontent.com/ka4gma/site-kit/main/install.ps1 | iex
$ErrorActionPreference = "Stop"
$dest   = Join-Path $HOME "site-kit"
$skills = Join-Path $HOME ".claude\skills"

if (Test-Path (Join-Path $dest ".git")) {
  Write-Host "Atualizando $dest"
  git -C $dest pull --ff-only
} else {
  Write-Host "Clonando em $dest"
  git clone https://github.com/ka4gma/site-kit $dest
}

New-Item -ItemType Directory -Force -Path $skills | Out-Null

# Skill do kit
$target = Join-Path $skills "site-kit"
if (Test-Path $target) { Remove-Item -Recurse -Force $target }
Copy-Item -Recurse (Join-Path $dest "skill\site-kit") $target
Write-Host "Skill site-kit instalada em $target"

# Skill de referências (repositório próprio), se ainda não existir
$refs = Join-Path $skills "niche-reference-hunt"
if (-not (Test-Path $refs)) {
  git clone https://github.com/ka4gma/niche-reference-hunt $refs
  Write-Host "Skill niche-reference-hunt instalada em $refs"
} else {
  Write-Host "niche-reference-hunt já existe em $refs (mantida)"
}

Push-Location $dest
npm install
Pop-Location

Write-Host ""
Write-Host "Pronto. Reinicie o Claude Code para carregar as skills."
Write-Host "Mostruário: cd $dest; npm run dev"
