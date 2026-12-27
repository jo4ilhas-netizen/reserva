# Gera as versoes em espanhol e ingles das paginas publicas, com endereco proprio para o Google.
#   index.html -> es.html, en.html      mariscal.html -> mariscal-es.html, mariscal-en.html   (idem para as outras)
# Rode sempre que mudar uma pagina publica em portugues:  powershell -NoProfile -File ferramentas/gerar-idiomas.ps1
# O texto da pagina continua traduzido no navegador (dicionarios em index.html, js/i18n-emp.js e js/pagina.js);
# aqui so muda o que o Google le antes disso: idioma, titulo, descricao, canonica, hreflang e links internos.
# Titulos e descricoes traduzidos ficam em ferramentas/idiomas.json.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$enc = New-Object System.Text.UTF8Encoding($false)
$TXT = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'idiomas.json'), $enc) | ConvertFrom-Json
# Descricoes de fotos e rotulos (alt, aria-label, title): [portugues, espanhol, ingles]. Foto nova = linha nova aqui.
$FOTOS = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'idiomas-fotos.json'), $enc) | ConvertFrom-Json
$site = 'https://reservamariscal.com.br/'
$pages = @('index','mariscal','araucaria','construtora','por-que-mariscal','um-dia-em-bombinhas','bombinhas')
$names = $pages -join '|'

function FileOf($b, $l) {
  if ($l -eq 'pt') { if ($b -eq 'index') { return 'index.html' } else { return "$b.html" } }
  if ($b -eq 'index') { return "$l.html" } else { return "$b-$l.html" }
}
function UrlOf($b, $l) {
  if ($l -eq 'pt' -and $b -eq 'index') { return $site }
  return $site + (FileOf $b $l)
}
function Attr($s) { return $s.Replace('&','&amp;').Replace('"','&quot;') }
function SetMeta($html, $pattern, $value) {
  $rx = [regex]$pattern
  if (-not $rx.IsMatch($html)) { throw "Nao achei $pattern" }
  return $rx.Replace($html, { param($m) $m.Groups[1].Value + $value + $m.Groups[2].Value }, 1)
}

$changed = @()
foreach ($b in $pages) {
  $ptPath = Join-Path $root (FileOf $b 'pt')
  $pt = [IO.File]::ReadAllText($ptPath, $enc)
  $nl = if ($pt.Contains("`r`n")) { "`r`n" } else { "`n" }
  # versao do idioma.js: a que ja esta na pagina em portugues (assim o gerador nunca volta para uma versao antiga)
  $iv = if ($pt -match 'js/idioma\.js\?v=(\d+)') { $Matches[1] } else { "1" }

  # bloco de idiomas logo depois da canonica (o mesmo nas tres versoes)
  $block = @(
    "<link rel=`"alternate`" hreflang=`"pt-BR`" href=`"$(UrlOf $b 'pt')`">",
    "<link rel=`"alternate`" hreflang=`"es`" href=`"$(UrlOf $b 'es')`">",
    "<link rel=`"alternate`" hreflang=`"en`" href=`"$(UrlOf $b 'en')`">",
    "<link rel=`"alternate`" hreflang=`"x-default`" href=`"$(UrlOf $b 'pt')`">",
    "<script src=`"js/idioma.js?v=$iv`"></script>"
  ) -join $nl
  $lines = $pt -split "\r?\n"
  $keep = $lines | Where-Object { $_ -notmatch '^<link rel="alternate" hreflang=' -and $_ -notmatch '^<script>\(function\(\)\{var q=\(new URLSearchParams\(location\.search\)\.get\("lang"\)' -and $_ -notmatch '^<script src="js/idioma\.js' }
  $out = New-Object System.Collections.Generic.List[string]
  foreach ($ln in $keep) { $out.Add($ln); if ($ln -match '^<link rel="canonical"') { $out.Add($block) } }
  $ptNew = $out -join $nl
  if ($ptNew -ne $pt) { [IO.File]::WriteAllText($ptPath, $ptNew, $enc); $changed += (FileOf $b 'pt') }

  # avisa quando uma foto nova entrou sem linha em idiomas-fotos.json
  foreach ($m in [regex]::Matches($ptNew, '<img[^>]* alt="([^"]{12,})"')) {
    $orig = [Net.WebUtility]::HtmlDecode($m.Groups[1].Value)
    if ($orig -notmatch '^(Reserva (Mariscal|Arauc.ria)|Voo Arquitetura e Engenharia)$' -and -not ($FOTOS | Where-Object { $_[0] -ceq $orig })) { Write-Output "Foto sem traducao em $(FileOf $b 'pt'): $orig" }
  }
  foreach ($l in @('es','en')) {
    $t = $TXT.$b.$l
    $h = $ptNew
    $h = SetMeta $h '(<html lang=")[^"]*("[^>]*>)' ($l + '" data-lang-force="' + $l)
    $h = SetMeta $h '(<title>)[^<]*(</title>)' ([Net.WebUtility]::HtmlEncode($t.title))
    $h = SetMeta $h '(<meta name="description" content=")[^"]*(")' (Attr $t.description)
    $h = SetMeta $h '(<meta property="og:title" content=")[^"]*(")' (Attr $t.ogTitle)
    $h = SetMeta $h '(<meta property="og:description" content=")[^"]*(")' (Attr $t.ogDescription)
    $h = SetMeta $h '(<meta property="og:locale" content=")[^"]*(")' $(if ($l -eq 'es') { 'es_ES' } else { 'en_US' })
    $h = SetMeta $h '(<meta property="og:url" content=")[^"]*(")' (UrlOf $b $l)
    $h = SetMeta $h '(<link rel="canonical" href=")[^"]*(")' (UrlOf $b $l)
    # palavras-chave e perguntas frequentes estao em portugues: ficam so na versao em portugues
    $h = [regex]::Replace($h, '(?m)^<meta name="keywords"[^\r\n]*\r?\n', '')
    $h = [regex]::Replace($h, '(?m)^<script type="application/ld\+json">\{"@context":"https://schema.org","@type":"FAQPage"[^\r\n]*\r?\n', '')
    # links internos seguem no mesmo idioma
    $h = [regex]::Replace($h, "href=`"(?:$names)\.html([#?][^`"]*)?`"", {
      param($m)
      $nm = [regex]::Match($m.Value, "href=`"($names)\.html").Groups[1].Value
      'href="' + (FileOf $nm $l) + $m.Groups[1].Value + '"'
    })
    $h = [regex]::Replace($h, "href=`"((?:apartamento|cobertura|flat|garden)-\d+-reserva-(?:mariscal|araucaria))\.html(#[^`"]*)?`"", { param($m) "href=`"" + $m.Groups[1].Value + "-$l.html" + $m.Groups[2].Value + "`"" })
    $h = [regex]::Replace($h, "<a class=`"un-l-g`" href=`"comprar-apartamento-canto-grande\.html`">.*?</a>", "")
    # guias que so existem em portugues (classe so-pt) saem das versoes es e en
    $h = [regex]::Replace($h, "<a class=`"emp-go so-pt`"[^>]*>.*?</a>", "")
    foreach ($f in $FOTOS) {
      $v = Attr $(if ($l -eq 'es') { $f[1] } else { $f[2] })
      foreach ($a in @('alt','aria-label','title')) { $h = $h.Replace(" $a=`"$(Attr $f[0])`"", " $a=`"$v`"") }
    }
    $h = $h.Replace('href="/"', 'href="' + (FileOf 'index' $l) + '"')
    $dest = Join-Path $root (FileOf $b $l)
    $old = if (Test-Path $dest) { [IO.File]::ReadAllText($dest, $enc) } else { '' }
    if (-not [string]::Equals($h, $old, [StringComparison]::Ordinal)) { [IO.File]::WriteAllText($dest, $h, $enc); $changed += (FileOf $b $l) }
  }
}

# mapa do site: as tres versoes de cada pagina
$sm = Join-Path $root 'sitemap.xml'
$x = [IO.File]::ReadAllText($sm, $enc)
$x2 = [regex]::Replace($x, '(https://reservamariscal\.com\.br/[^<"?]*)\?lang=(es|en)', {
  param($m)
  $u = $m.Groups[1].Value; $l = $m.Groups[2].Value
  $f = $u.Substring($site.Length); $bb = if ($f -eq '') { 'index' } else { $f -replace '\.html$','' }
  UrlOf $bb $l
})
if ($x2 -ne $x) { [IO.File]::WriteAllText($sm, $x2, $enc); $changed += 'sitemap.xml' }

if ($changed.Count) { Write-Output ('Atualizado: ' + ($changed -join ', ')) } else { Write-Output 'Nada mudou.' }
