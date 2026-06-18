<#
.SYNOPSIS
    获取 GitHub 本周热门项目（Top 10），自动克隆并生成项目分析报告。

.DESCRIPTION
    从 https://github.com/trending?since=weekly 抓取本周获得星星最多的前 10 个项目，
    克隆到当前目录，然后为每个新项目生成详细的分析 MD 文件。
    已经分析过的项目会自动跳过。

.EXAMPLE
    cd d:\002-clone\clones
    powershell -ExecutionPolicy Bypass -File scripts\fetch-trending.ps1
#>

param(
    [int]$TopN = 10,
    [string]$CloneDir = (Get-Location).Path
)

$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host " GitHub Trending - Weekly Top $TopN" -ForegroundColor Cyan
Write-Host " $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# ── 1. Fetch trending page ──────────────────────────────────────────
Write-Host "[1/5] Fetching GitHub trending page..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "https://github.com/trending?since=weekly" -UseBasicParsing -TimeoutSec 30
    $html = $response.Content
}
catch {
    Write-Host "  ERROR: Failed to fetch trending page: $_" -ForegroundColor Red
    exit 1
}

# ── 2. Parse repos and weekly stars ─────────────────────────────────
Write-Host "[2/5] Parsing trending repositories..." -ForegroundColor Yellow

# Extract repo links: /owner/repo pattern in h2 headings
$repoMatches = [regex]::Matches($html, '<h2[^>]*>\s*<a[^>]*href="(/[^/]+/[^"]+)"')

# Extract weekly star counts: "X,XXX stars this week"
$starMatches = [regex]::Matches($html, '([\d,]+)\s+stars?\s+this\s+week')

# Build repo list with weekly stars
$repos = @()
for ($i = 0; $i -lt $repoMatches.Count -and $i -lt $starMatches.Count; $i++) {
    $repoPath = $repoMatches[$i].Groups[1].Value.Trim()
    $weeklyStarsStr = $starMatches[$i].Groups[1].Value -replace ',', ''
    $weeklyStars = [int]$weeklyStarsStr
    
    # Avoid duplicates
    if ($repos | Where-Object { $_.Path -eq $repoPath }) { continue }
    
    $repos += [PSCustomObject]@{
        Path        = $repoPath
        Owner       = ($repoPath -split '/')[1]
        Name        = ($repoPath -split '/')[2]
        WeeklyStars = $weeklyStars
        Url         = "https://github.com$repoPath"
    }
}

# Sort by weekly stars descending, take top N
$repos = $repos | Sort-Object -Property WeeklyStars -Descending | Select-Object -First $TopN

if ($repos.Count -eq 0) {
    Write-Host "  ERROR: No repos found. HTML structure may have changed." -ForegroundColor Red
    exit 1
}

Write-Host "  Found $($repos.Count) trending repositories:" -ForegroundColor Green
$repos | ForEach-Object {
    Write-Host ("    {0,-35} {1,6} stars/week" -f $_.Path, $_.WeeklyStars) -ForegroundColor Gray
}
Write-Host ""

# ── 3. Clone new repos ─────────────────────────────────────────────
Write-Host "[3/5] Cloning repositories..." -ForegroundColor Yellow
$newRepos = @()
$skippedRepos = @()

foreach ($repo in $repos) {
    $targetDir = Join-Path $CloneDir $repo.Name
    
    if (Test-Path $targetDir) {
        Write-Host "  SKIP: $($repo.Name) already exists" -ForegroundColor DarkGray
        $skippedRepos += $repo
        continue
    }
    
    Write-Host "  Cloning $($repo.Url) ..." -ForegroundColor White
    $cloneOutput = & git clone --depth 1 $repo.Url $targetDir 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  OK:   $($repo.Name) cloned" -ForegroundColor Green
        $newRepos += $repo
    }
    else {
        Write-Host "  FAIL: $($repo.Name) - $cloneOutput" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "  New: $($newRepos.Count) | Skipped: $($skippedRepos.Count)" -ForegroundColor Cyan
Write-Host ""

# ── 4. Analyze new repos ───────────────────────────────────────────
if ($newRepos.Count -gt 0) {
    Write-Host "[4/5] Analyzing new repositories..." -ForegroundColor Yellow
    
    foreach ($repo in $newRepos) {
        $targetDir = Join-Path $CloneDir $repo.Name
        $overviewFile = Join-Path $CloneDir "$($repo.Name)-project-overview.md"
        
        Write-Host "  Analyzing $($repo.Name) ..." -ForegroundColor White
        
        try {
            $analyzeScript = Join-Path $scriptDir "analyze-repo.mjs"
            & node $analyzeScript $targetDir $repo.Url $overviewFile
            if ($LASTEXITCODE -eq 0) {
                Write-Host "  OK:   $($repo.Name)-project-overview.md generated" -ForegroundColor Green
            }
            else {
                Write-Host "  FAIL: Analysis failed for $($repo.Name)" -ForegroundColor Red
            }
        }
        catch {
            Write-Host "  FAIL: Analysis failed for $($repo.Name) - $_" -ForegroundColor Red
        }
    }
}
else {
    Write-Host "[4/5] No new repos to analyze." -ForegroundColor DarkGray
}

Write-Host ""

# ── 5. Update clone-source.bat and .gitignore ──────────────────────
Write-Host "[5/5] Updating clone-source.bat and .gitignore..." -ForegroundColor Yellow

# -- Update clone-source.bat --
$batFile = Join-Path $CloneDir "clone-source.bat"
$batContent = if (Test-Path $batFile) { Get-Content $batFile -Raw -Encoding UTF8 } else { "" }

foreach ($repo in $repos) {
    $marker = "[$($repo.Name)]"
    if ($batContent -notmatch [regex]::Escape($marker)) {
        $entry = @"

echo [$($repo.Name)]
echo   Source: $($repo.Url).git
echo   Command: git clone $($repo.Url).git
echo   Info: GitHub Trending Weekly Top $TopN ($($repo.WeeklyStars) stars/week)
echo.
"@
        # Insert before the "添加新的克隆记录" comment block
        if ($batContent -match '(REM =+\r?\nREM  )') {
            $batContent = $batContent -replace '(REM =+\r?\nREM  )', "$entry`$1"
        }
        else {
            $batContent += $entry
        }
        Write-Host "  + Added $($repo.Name) to clone-source.bat" -ForegroundColor Gray
    }
}
# Ensure UTF-8 BOM
[System.IO.File]::WriteAllText($batFile, $batContent, [System.Text.UTF8Encoding]::new($true))

# -- Update .gitignore --
$gitignoreFile = Join-Path $CloneDir ".gitignore"
$gitignoreContent = if (Test-Path $gitignoreFile) { Get-Content $gitignoreFile -Raw -Encoding UTF8 } else { "" }

foreach ($repo in $repos) {
    $entry = "$($repo.Name)/"
    if ($gitignoreContent -notmatch [regex]::Escape($entry)) {
        # Append before the "保留说明文件" section
        if ($gitignoreContent -match '(# 保留说明文件)') {
            $gitignoreContent = $gitignoreContent -replace '(# 保留说明文件)', "$entry`n`$1"
        }
        else {
            $gitignoreContent += "`n$entry`n"
        }
        Write-Host "  + Added $entry to .gitignore" -ForegroundColor Gray
    }
}
[System.IO.File]::WriteAllText($gitignoreFile, $gitignoreContent, [System.Text.UTF8Encoding]::new($true))

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host " Done!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Summary:" -ForegroundColor White
Write-Host "  Total trending repos:  $($repos.Count)" -ForegroundColor Gray
Write-Host "  Newly cloned:          $($newRepos.Count)" -ForegroundColor Gray
Write-Host "  Already existed:       $($skippedRepos.Count)" -ForegroundColor Gray
Write-Host ""
