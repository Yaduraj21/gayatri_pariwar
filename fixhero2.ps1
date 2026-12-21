$p = "D:\gayatri_pariwar\src\components\sections\Hero.jsx"
$s = Get-Content -Raw -Encoding UTF8 $p
$pairs = @(
  @('pb-6 pt-5 text-center sm:px-8 sm:pb-9 sm:pt-12"', 'pb-6 pt-4 text-center sm:px-8 sm:pb-9 sm:pt-12"'),
  @('className="hero-line mt-3 font-tiro text-[1.05rem] leading-relaxed text-gold-200 sm:mt-5 sm:text-2xl"', 'className="hero-line mt-2.5 font-tiro text-[1.05rem] leading-relaxed text-gold-200 sm:mt-5 sm:text-2xl"'),
  @('<span className="pill-badge hero-line mt-3 sm:mt-5">', '<span className="pill-badge hero-line mt-2.5 sm:mt-5">'),
  @('className="mt-3 flex flex-col items-center font-serif font-extrabold sm:mt-5"', 'className="mt-2.5 flex flex-col items-center font-serif font-extrabold sm:mt-5"'),
  @("fontWeight: 700,`n                lineHeight: 1.4,", "fontWeight: 700,`n                lineHeight: 1.28,"),
  @("fontSize: 'clamp(2.2rem, 10.4vw, 4.9rem)',", "fontSize: 'clamp(2.1rem, 9.8vw, 4.9rem)',"),
  @('className="hero-fade mt-3 max-w-2xl font-sans text-[1.02rem] font-medium leading-relaxed text-ivory-100/95 sm:mt-3.5 sm:text-xl"', 'className="hero-fade mt-2.5 max-w-2xl text-balance font-sans text-[0.96rem] font-medium leading-snug text-ivory-100/95 sm:mt-3.5 sm:text-xl sm:leading-relaxed"'),
  @('<OrnamentDivider className="hero-fade mt-2.5 text-gold-400 sm:mt-4" />', '<OrnamentDivider className="hero-fade mt-2 text-gold-400 sm:mt-4" />'),
  @('className="hero-fade mt-4 w-full max-w-xl rounded-2xl border border-gold-400/45 bg-maroon-950/60 px-4 py-3.5 shadow-', 'className="hero-fade mt-3 w-full max-w-xl rounded-2xl border border-gold-400/45 bg-maroon-950/60 px-4 py-3 shadow-'),
  @('className="mx-auto my-2.5 flex max-w-xs items-center justify-center gap-2 text-gold-500/60 sm:my-3" aria-hidden="true"', 'className="mx-auto my-2 flex max-w-xs items-center justify-center gap-2 text-gold-500/60 sm:my-3" aria-hidden="true"'),
  @('<p className="flex items-start justify-center gap-2 text-center font-sans text-[0.95rem] leading-relaxed text-ivory-100/90 sm:text-base">', '<p className="flex items-start justify-center gap-2 text-center font-sans text-[0.9rem] leading-relaxed text-ivory-100/90 sm:text-base">'),
  @('className="hero-fade mt-4 flex w-full flex-col items-stretch justify-center gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:gap-3"', 'className="hero-fade mt-3 flex w-full flex-col items-stretch justify-center gap-2 sm:mt-5 sm:flex-row sm:items-center sm:gap-3"')
)
foreach ($pr in $pairs) {
  if (-not $s.Contains($pr[0])) { Write-Output "NOT FOUND: $($pr[0].Substring(0, [Math]::Min(80, $pr[0].Length)))" }
  $s = $s.Replace($pr[0], $pr[1])
}
[System.IO.File]::WriteAllText($p, $s, (New-Object System.Text.UTF8Encoding($false)))
Write-Output "done"
