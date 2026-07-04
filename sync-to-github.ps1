param(
  [string]$RemoteUrl = "",
  [string]$Message = ""
)

$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $RepoDir

function Run-Git {
  param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Args)
  & git @Args
  if ($LASTEXITCODE -ne 0) {
    throw "git $($Args -join ' ') failed"
  }
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw "Git is not installed or not in PATH."
}

if (-not (Test-Path ".git")) {
  Run-Git init
  Run-Git branch -M main
}

$hasRemote = $false
try {
  $origin = (& git remote get-url origin 2>$null)
  if ($LASTEXITCODE -eq 0 -and $origin) {
    $hasRemote = $true
  }
} catch {
  $hasRemote = $false
}

if (-not $hasRemote) {
  if ([string]::IsNullOrWhiteSpace($RemoteUrl)) {
    $RemoteUrl = Read-Host "请输入 GitHub 仓库地址，例如 https://github.com/你的用户名/g-writing-feed-site.git"
  }
  if ([string]::IsNullOrWhiteSpace($RemoteUrl)) {
    throw "没有 GitHub 仓库地址，无法同步。"
  }
  Run-Git remote add origin $RemoteUrl
}

if ([string]::IsNullOrWhiteSpace($Message)) {
  $Message = "Update G writing feed site $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

Run-Git add -A

$status = (& git status --porcelain)
if ($status) {
  Run-Git commit -m $Message
} else {
  Write-Host "没有新改动需要提交。"
}

Run-Git branch -M main
Run-Git push -u origin main

$remote = (& git remote get-url origin).Trim()
if ($remote -match "github\.com[:/](?<owner>[^/]+)/(?<repo>[^/.]+)(\.git)?$") {
  $owner = $Matches.owner
  $repo = $Matches.repo
  Write-Host ""
  Write-Host "同步完成。GitHub Pages 地址通常是："
  Write-Host "https://$owner.github.io/$repo/"
  Write-Host ""
  Write-Host "如果第一次发布没有马上打开，请等 1-3 分钟让 Pages 部署完成。"
}
