[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$DazzleDir  = "C:\projects\sispet\dazzle"
$StorageDir = Join-Path $DazzleDir "storage"
$ScrapedDir = Join-Path $StorageDir "scraped"
$Stage01Dir = Join-Path $StorageDir "stage01"
$BrandDir   = Join-Path $StorageDir "brand"
$SlidesDir  = Join-Path $StorageDir "slides"
$CustomDir  = Join-Path $StorageDir "custom"
$MediaDir   = Join-Path $StorageDir "media"

function ConvertTo-WebUrl([string]$FullFile) {
    $rel = $FullFile.Substring($DazzleDir.Length).TrimStart('\', '/') -replace '\\', '/'
    $segs = $rel -split '/' | ForEach-Object { [System.Uri]::EscapeDataString($_) }
    return "./" + ($segs -join "/")
}

$Sha1 = [System.Security.Cryptography.SHA1]::Create()
$SeenHashes = New-Object System.Collections.Generic.HashSet[string]
$PollutedNameRx = '(?i)(scarlett|foreveryoung|forever-young|ca-korea|companapet|sismall|sismii|edusis|sistv|medix|iruka|n\.b\.s|nbs|qubit|bioherbs|beauty|rebuilt_s|us_mfg|icon-cart|payment|visa|mastercard|paypal|flag|avatar|wp-smiley|reference_full)'

function Test-AndRegisterImage([string]$FullFile, [int]$MinW = 90, [int]$MinH = 70, [bool]$AllowDup = $false) {
    if (-not (Test-Path $FullFile)) { return $null }
    $fi = Get-Item $FullFile
    if ($fi.Length -lt 1400 -or $fi.FullName -match $PollutedNameRx) { return $null }
    $bytes = [System.IO.File]::ReadAllBytes($fi.FullName)
    $hash  = [System.BitConverter]::ToString($Sha1.ComputeHash($bytes)).Replace("-", "").Substring(0, 16)
    if ((-not $AllowDup) -and (-not $SeenHashes.Add($hash))) { return $null }

    $w = 0; $h = 0
    if ($fi.Extension -match '^\.(png|jpg|jpeg|gif)$') {
        $ms = $null; $im = $null
        try {
            $ms = New-Object System.IO.MemoryStream(,$bytes)
            $im = [System.Drawing.Image]::FromStream($ms, $false, $false)
            $w = $im.Width; $h = $im.Height
        } catch { return $null } finally {
            if ($null -ne $im) { $im.Dispose() }
            if ($null -ne $ms) { $ms.Dispose() }
        }
        if ($w -lt $MinW -or $h -lt $MinH) { return $null }
    }
    return [PSCustomObject]@{
        name   = $fi.Name
        url    = ConvertTo-WebUrl $fi.FullName
        kb     = [Math]::Round($fi.Length / 1KB, 1)
        width  = $w
        height = $h
    }
}

# 1) Brand Logo & Favicon
$CustomLogo = Get-ChildItem -Path (Join-Path $CustomDir "brand") -Filter "nav_logo*" -File -ErrorAction SilentlyContinue | Select-Object -First 1
$NavLogoUrl = if ($CustomLogo) { ConvertTo-WebUrl $CustomLogo.FullName }
              elseif (Test-Path (Join-Path $BrandDir "dazzle_nav_logo.png")) { "./storage/brand/dazzle_nav_logo.png" }
              else { "./storage/scraped/_brand/dazzle_official_logo.png" }

$CustomFav  = Get-ChildItem -Path (Join-Path $CustomDir "brand") -Filter "favicon*" -File -ErrorAction SilentlyContinue | Select-Object -First 1
$Fav64Url   = if ($CustomFav) { ConvertTo-WebUrl $CustomFav.FullName }
              elseif (Test-Path (Join-Path $BrandDir "dazzle_favicon_64.png")) { "./storage/brand/dazzle_favicon_64.png" }
              else { $NavLogoUrl }
$Fav192Url  = if ($CustomFav) { ConvertTo-WebUrl $CustomFav.FullName }
              elseif (Test-Path (Join-Path $BrandDir "dazzle_favicon_192.png")) { "./storage/brand/dazzle_favicon_192.png" }
              else { $Fav64Url }

# 2) Rescue any MP4/WebM videos across stage01, custom\videos, storage, _backups, or Downloads
$VideoUrls = New-Object System.Collections.Generic.List[object]
$SeenVidHashes = New-Object System.Collections.Generic.HashSet[string]

$VidSearchDirs = @(
    (Join-Path $CustomDir "videos"),
    $Stage01Dir,
    $MediaDir,
    $StorageDir,
    (Join-Path $DazzleDir "_backups")
)
foreach ($vd in $VidSearchDirs) {
    if (-not (Test-Path $vd)) { continue }
    Get-ChildItem -Path $vd -Recurse -File -ErrorAction SilentlyContinue | Where-Object {
        $_.Extension -match '^\.(mp4|webm|mov)$' -and $_.Length -gt 15000 -and $_.Length -lt 24.5MB -and $_.Name -notmatch $PollutedNameRx
    } | Sort-Object Name | ForEach-Object {
        $vb = [System.IO.File]::ReadAllBytes($_.FullName)
        $vh = [System.BitConverter]::ToString($Sha1.ComputeHash($vb)).Replace("-", "").Substring(0, 16)
        if ($SeenVidHashes.Add($vh)) {
            $targetFile = $_.FullName
            # If video was inside _backups, copy it into storage\media so it deploys cleanly!
            if ($targetFile -match '\\_backups\\') {
                $rescued = Join-Path $MediaDir $_.Name
                if (-not (Test-Path $rescued)) { Copy-Item -Path $targetFile -Destination $rescued -Force }
                $targetFile = $rescued
            }
            $VideoUrls.Add([PSCustomObject]@{
                kind = "mp4"
                name = $_.Name
                url  = ConvertTo-WebUrl $targetFile
                mb   = [Math]::Round($_.Length / 1MB, 2)
            })
        }
    }
}

# Also add any YouTube embeds found on dazzlepetfood.com
$MetaJsonPath = Join-Path $ScrapedDir "brand_and_slides_meta.json"
if (Test-Path $MetaJsonPath) {
    try {
        $bm = Get-Content -Path $MetaJsonPath -Raw -Encoding UTF8 | ConvertFrom-Json
        foreach ($yt in $bm.youtubeEmbeds) {
            if ($yt) { $VideoUrls.Add([PSCustomObject]@{ kind = "youtube"; name = "DAZZLE Official Video"; url = [string]$yt; mb = 0 }) }
        }
    } catch {}
}

# 3) Custom User Drop-in Folders
function Scan-FolderImages([string]$DirPath, [bool]$AllowDup = $false) {
    $list = New-Object System.Collections.Generic.List[string]
    if (-not (Test-Path $DirPath)) { return @() }
    Get-ChildItem -Path $DirPath -Recurse -File -ErrorAction SilentlyContinue | Where-Object {
        $_.Extension -match '^\.(png|jpg|jpeg|webp|gif)$'
    } | Sort-Object FullName | ForEach-Object {
        $r = Test-AndRegisterImage -FullFile $_.FullName -AllowDup $AllowDup
        if ($r) { $list.Add($r.url) }
    }
    return @($list)
}

$CustomPools = [ordered]@{
    home       = Scan-FolderImages (Join-Path $CustomDir "home") $true
    brandStory = Scan-FolderImages (Join-Path $CustomDir "brand-story") $true
    dog        = Scan-FolderImages (Join-Path $CustomDir "dog") $true
    cat        = Scan-FolderImages (Join-Path $CustomDir "cat") $true
}

# 4) Scraped 6 Pages (Images + Cleaned Text Blocks & Tables)
$NoiseTextRx = '(?i)(Dazzle\s+Vietnam|Gia\s*Hoa|Phuoc\s*Long|Ho\s*Chi\s*Minh|0886\s*660\s*312|dazzlepetfood\.vn@gmail|kighk1122|Seoul\s+Forest|Agritech|Sukhumvit|denniiku@|ACANA\s+pet\s+food|threat\s+of\s+predators|Add\s+to\s+cart|No\s+products\s+in\s+the\s+cart|Return\s+to\s+shop|100%\s+refund|free\s+returns|SHOPEE|TIKTOK|Registration\s+Information|Leave\s+your\s+information|Flatsome\s+Theme|Skip\s+to\s+content|Copyright\s+202)'
$ScrapedMap  = [ordered]@{}

foreach ($pk in @("home", "introduction", "pet-food", "dog-lamb-rice", "dog-small-breed", "cat-chicken-salmon")) {
    $imgs = Scan-FolderImages (Join-Path $ScrapedDir "$pk\images") $true
    $paras = New-Object System.Collections.Generic.List[string]
    $tables = New-Object System.Collections.Generic.List[object]
    $cj = Join-Path $ScrapedDir "$pk\content.json"
    if (Test-Path $cj) {
        try {
            $co = Get-Content -Path $cj -Raw -Encoding UTF8 | ConvertFrom-Json
            foreach ($b in $co.blocks) {
                if ($b.type -eq "table" -and $b.rows) {
                    $tables.Add($b.rows)
                } elseif ($b.text) {
                    $t = ([string]$b.text).Trim()
                    if ($t.Length -ge 24 -and $t.Length -le 1200 -and ($t -notmatch $NoiseTextRx)) {
                        if (-not $paras.Contains($t)) { $paras.Add($t) }
                    }
                }
            }
            if ($co.videos) {
                foreach ($sv in $co.videos) {
                    $svStr = ([string]$sv).Trim()
                    if ($svStr -match 'youtube\.com|youtu\.be' -and (-not ($VideoUrls | Where-Object { $_.url -eq $svStr }))) {
                        $VideoUrls.Add([PSCustomObject]@{ kind = "youtube"; name = "DAZZLE Video ($pk)"; url = $svStr; mb = 0 })
                    }
                }
            }
        } catch {}
    }
    $ScrapedMap[$pk] = [PSCustomObject]@{
        images = $imgs
        texts  = @($paras)
        tables = @($tables)
    }
}

# 5) Full Slides (Catalogue PDF 14 Pages + PPTX Slide Decks + PPTX Extracted Media)
$PdfSlides  = Scan-FolderImages (Join-Path $SlidesDir "catalogue_pdf") $true
$PptxSlides = Scan-FolderImages (Join-Path $SlidesDir "pptx_decks") $true
$PptxMedia  = Scan-FolderImages (Join-Path $ScrapedDir "stage01_pptx_media") $false

# 6) stage01 Attached Package Artworks & Dielines
$Stage01All = New-Object System.Collections.Generic.List[object]
if (Test-Path $Stage01Dir) {
    Get-ChildItem -Path $Stage01Dir -File | Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp)$' } | Sort-Object Name | ForEach-Object {
        $reg = Test-AndRegisterImage -FullFile $_.FullName -AllowDup $true
        if ($reg) { $Stage01All.Add($reg) }
    }
}

# 7) Existing dazzle\storage\kr-detail, clean_v2, assets, and storage\img_* (Deduplicated Pure DAZZLE Visuals!)
$KrDog = New-Object System.Collections.Generic.List[string]
$KrCat = New-Object System.Collections.Generic.List[string]
$KrDir = Join-Path $StorageDir "kr-detail"
if (Test-Path $KrDir) {
    Get-ChildItem -Path $KrDir -Recurse -File | Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp)$' } | Sort-Object FullName | ForEach-Object {
        $r = Test-AndRegisterImage -FullFile $_.FullName -MinW 160 -MinH 120
        if ($r) {
            if ($_.FullName -match '(?i)cat|salmon|flutd') { $KrCat.Add($r.url) }
            else { $KrDog.Add($r.url) }
        }
    }
}

$CleanV2Urls = Scan-FolderImages (Join-Path $StorageDir "clean_v2") $false
$AssetsRootUrls = Scan-FolderImages (Join-Path $DazzleDir "assets") $false

$LegacyArchiveUrls = New-Object System.Collections.Generic.List[string]
Get-ChildItem -Path $StorageDir -File -ErrorAction SilentlyContinue | Where-Object {
    $_.Extension -match '^\.(jpg|jpeg|png|webp)$' -and $_.Name -notmatch '^dazzle_logo_'
} | Sort-Object Name | ForEach-Object {
    $r = Test-AndRegisterImage -FullFile $_.FullName -MinW 180 -MinH 130
    if ($r) { $LegacyArchiveUrls.Add($r.url) }
}

function Pick-Url([string[]]$Patterns, [string]$Fallback) {
    foreach ($pat in $Patterns) {
        $m1 = $Stage01All | Where-Object { $_.name -match $pat } | Sort-Object kb -Descending | Select-Object -First 1
        if ($m1) { return $m1.url }
        $m2 = $CleanV2Urls | Where-Object { $_ -match $pat } | Select-Object -First 1
        if ($m2) { return $m2 }
    }
    return $Fallback
}

$DefDog = if ($ScrapedMap["dog-lamb-rice"].images.Count -gt 0) { $ScrapedMap["dog-lamb-rice"].images[0] }
          elseif ($Stage01All.Count -gt 0) { $Stage01All[0].url } else { $NavLogoUrl }
$DefCat = if ($ScrapedMap["cat-chicken-salmon"].images.Count -gt 0) { $ScrapedMap["cat-chicken-salmon"].images[0] } else { $DefDog }

$Packages = [ordered]@{
    familyLineup7  = Pick-Url @('(?i)KakaoTalk', '(?i)lineup', '(?i)family') $(if ($ScrapedMap["home"].images.Count -gt 0) { $ScrapedMap["home"].images[0] } else { $DefDog })
    catChicken80   = Pick-Url @('7761', '(?i)chicken.*cat') $DefCat
    dogLambBlend16 = Pick-Url @('7762', '(?i)lamb.*rice.*dog') $DefDog
    catBlend16     = Pick-Url @('7763', '(?i)chicken.*salmon.*cat') $DefCat
    catOcean70     = Pick-Url @('7764', '(?i)ocean.*fish') $DefCat
    dogSalmonOrg70 = Pick-Url @('7765', '(?i)salmon.*dog') $DefDog
    dogLambOrg70   = Pick-Url @('7766', '(?i)lamb.*dog') $DefDog
    dogPouch70A    = Pick-Url @('8274') ""
    dogPouch70B    = Pick-Url @('8291') ""
    catPouch70A    = Pick-Url @('8275') ""
    catPouch70B    = Pick-Url @('8287') ""
    catBag15Spec   = Pick-Url @('8288') ""
    dogBag15Spec   = Pick-Url @('8289') ""
    softBronchi    = Pick-Url @('(?i)bronchi', '(?i)soft.*2') $(if ($PdfSlides.Count -ge 9) { $PdfSlides[8] } elseif ($PptxMedia.Count -ge 6) { $PptxMedia[5] } else { $DefDog })
    softTearStains = Pick-Url @('(?i)tear', '(?i)soft.*1')    $(if ($PdfSlides.Count -ge 10) { $PdfSlides[9] } elseif ($PptxMedia.Count -ge 5) { $PptxMedia[4] } else { $DefDog })
}

$Payload = [ordered]@{
    generatedAt = (Get-Date -Format "yyyy-MM-ddTHH:mm:ssK")
    logo        = $NavLogoUrl
    favicon64   = $Fav64Url
    favicon192  = $Fav192Url
    packages    = $Packages
    videos      = @($VideoUrls)
    slides      = [ordered]@{
        cataloguePdf = $PdfSlides
        pptxDecks    = $PptxSlides
        pptxMedia    = $PptxMedia
    }
    scraped     = $ScrapedMap
    stage01     = @($Stage01All | ForEach-Object { [PSCustomObject]@{ name = $_.name; url = $_.url } })
    extraPools  = [ordered]@{
        custom        = $CustomPools
        krDetailDog   = @($KrDog)
        krDetailCat   = @($KrCat)
        cleanV2       = $CleanV2Urls
        assetsFolder  = $AssetsRootUrls
        storageLegacy = @($LegacyArchiveUrls)
    }
}

$Utf8 = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $DazzleDir "dazzle_assets.js"), ("window.DAZZLE_ASSETS = " + ($Payload | ConvertTo-Json -Depth 8) + ";`n"), $Utf8)
Write-Host ("  [Assets Synced] Videos={0} | PDF Slides={1} | PPTX Slides={2} | PPTX Media={3} | stage01={4} | krDog={5} | krCat={6} | Archive={7}" -f `
    $VideoUrls.Count, $PdfSlides.Count, $PptxSlides.Count, $PptxMedia.Count, $Stage01All.Count, $KrDog.Count, $KrCat.Count, $LegacyArchiveUrls.Count) -ForegroundColor Green