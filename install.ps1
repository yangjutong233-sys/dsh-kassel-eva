# 卡塞尔主题 + EVA 桌宠 一键部署脚本（在目标机以 PowerShell 运行）
# 用法：在解压出的部署包根目录（本脚本所在目录）执行  ./install.ps1
# 默认 profile：%USERPROFILE%\.dsh\profiles\
param(
  [string]$ProfilesRoot = (Join-Path $env:USERPROFILE '.dsh\profiles'),
  [string]$SourceDir = $PSScriptRoot
)

$ErrorActionPreference = 'Stop'
$localRoot = Join-Path $ProfilesRoot 'node_modules\@local'
$patchFile = Join-Path $ProfilesRoot 'web\cordis.patch.yml'

$plugins = @('kassel-theme', 'eva-pet')

Write-Host "==> 目标 @local: $localRoot"
Write-Host "==> patch 文件: $patchFile"

if (-not (Test-Path $patchFile)) { throw "找不到 cordis.patch.yml: $patchFile" }

foreach ($name in $plugins) {
  $pkg = Join-Path $SourceDir "@local\$name"
  if (-not (Test-Path $pkg)) { throw "找不到插件包: $pkg" }
  New-Item -ItemType Directory -Force -Path $localRoot | Out-Null
  $dest = Join-Path $localRoot $name
  Copy-Item -Recurse -Force $pkg $dest
  Write-Host "==> 已复制插件 $name -> $dest"
}

# 追加 insert（若还没有）
$content = Get-Content $patchFile -Raw -ErrorAction Stop
$insertBlock = "    - id: kassel-theme`n      name: '@local/kassel-theme'`n`n    - id: eva-pet`n      name: '@local/eva-pet'"

if ($content -match "\- id:\s*kassel-theme" -and $content -match "\- id:\s*eva-pet") {
  Write-Host "==> cordis.patch.yml 已含两个插件，跳过追加"
} else {
  # 只追加缺失的那个（分两次，保持 if 各自独立）
  if (-not ($content -match "\- id:\s*kassel-theme")) {
    $content = AppendInsert $content "    - id: kassel-theme`n      name: '@local/kassel-theme'"
  }
  if (-not ($content -match "\- id:\s*eva-pet")) {
    $content = AppendInsert $content "    - id: eva-pet`n      name: '@local/eva-pet'"
  }
  Set-Content $patchFile $content -Encoding UTF8
  Write-Host "==> 已把缺失的 insert 追加到 cordis.patch.yml"
}

Write-Host "==> 预检配置（应 exit 0）："
dsh --profile web --dump-config
Write-Host "==> 若上面 exit 0，请重启 DSH 后浏览器 Ctrl+F5 验收。"

function AppendInsert([string]$content, [string]$line) {
  if ($content -match '(?ms)(^- insert:\s*\n)') {
    return $content -replace '(?ms)(^- insert:\s*\n)', "`$1$line`n"
  }
  return $content.TrimEnd() + "`n`n- insert:`n" + $line + "`n"
}
