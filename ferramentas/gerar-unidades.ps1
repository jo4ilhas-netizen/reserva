# Gera a página própria de cada unidade à venda, em português, espanhol e inglês.
#   cobertura-302-reserva-mariscal.html, cobertura-302-reserva-mariscal-es.html, cobertura-302-reserva-mariscal-en.html, e assim por diante.
# Rode depois de mudar um texto daqui:  powershell -NoProfile -File ferramentas/gerar-unidades.ps1
# Área, suítes, vagas e status vêm de js/dados.js na hora (js/unidade.js): unidade vendida muda sozinha, sem rodar nada.
# Para a unidade aparecer no espelho com link, ela precisa estar em "paginas" no js/dados.js.
# Valores nunca entram nestas páginas.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$enc = New-Object System.Text.UTF8Encoding($false)
$site = 'https://reservamariscal.com.br/'
$LANGS = @('pt','es','en')
$global:L = 'pt'
$hoje = (Get-Date).ToString('yyyy-MM-dd')

function P($pt, $es, $en) { return @{ pt = $pt; es = $es; en = $en } }
function T($h) { if ($h -is [hashtable]) { return $h[$global:L] } return $h }
function A($s) { return ([string]$s).Replace('&','&amp;').Replace('"','&quot;') }
function J($s) { return ([string]$s).Replace('\','\\').Replace('"','\"') }
function FileOf($slug, $l) { if ($l -eq 'pt') { return "$slug.html" } return "$slug-$l.html" }
function Pg($b) {
  $l = $global:L
  if ($b -eq 'index') { if ($l -eq 'pt') { return 'index.html' } return "$l.html" }
  if ($l -eq 'pt') { return "$b.html" } return "$b-$l.html"
}
function Num($n) {
  $c = @{ pt = 'pt-BR'; es = 'es-ES'; en = 'en-US' }[$global:L]
  $f = if (([double]$n) % 1 -eq 0) { 'N0' } else { 'N2' }; return ([double]$n).ToString($f, [Globalization.CultureInfo]::GetCultureInfo($c))
}
function Andar($n) {
  switch ($global:L) {
    'pt' { return "$($n)º andar" }
    'es' { return "$($n).º piso" }
    default { return (@{ 2 = '2nd'; 3 = '3rd'; 4 = '4th'; 5 = '5th'; 6 = '6th' }[[int]$n]) + ' floor' }
  }
}
function Fill($h, $vars) {
  $o = @{}
  foreach ($k in $h.Keys) { $s = $h[$k]; foreach ($v in $vars.Keys) { $s = $s.Replace('{' + $v + '}', [string]$vars[$v]) }; $o[$k] = $s }
  return $o
}

# ---------------------------------------------------------------- textos fixos
$UI = @{
  home     = P 'Início' 'Inicio' 'Home'
  fale     = P 'Falar com o comercial' 'Hablar con ventas' 'Talk to sales'
  mFotos   = P 'Fotos' 'Fotos' 'Photos'
  mFicha   = P 'Ficha técnica' 'Ficha técnica' 'Specifications'
  mVideo   = P 'Vídeo' 'Video' 'Video'
  mPlanta  = P 'Planta' 'Plano' 'Floor plan'
  valor    = P 'Receber valor e condições' 'Recibir precio y condiciones' 'Get price and terms'
  visita   = P 'Agendar minha visita' 'Agendar mi visita' 'Book my visit'
  visita302 = P 'Visitar a 302 decorada' 'Visitar el 302 decorado' 'Visit the decorated 302'
  vcall    = P 'Visita por videochamada, para quem está longe' 'Visita por videollamada, para quien está lejos' 'Video call tour, for those far away'
  nota     = P 'Valores e condições são enviados pelo WhatsApp, pelo comercial ou pelo seu corretor.' 'Precios y condiciones se envían por WhatsApp, por ventas o por tu corredor.' 'Prices and terms are sent on WhatsApp by our sales team or your broker.'
  waValor  = P 'quero receber o valor e as condições' 'quiero recibir el precio y las condiciones' "I'd like to receive the price and terms"
  waVisita = P 'quero agendar uma visita' 'quiero agendar una visita' "I'd like to book a visit"
  waVcall  = P 'quero uma visita por videochamada' 'quiero una visita por videollamada' "I'd like a video call tour"
  waInfo   = P 'quero mais informações' 'quiero más información' "I'd like more information"
  eyAmb    = P 'Ambientes' 'Ambientes' 'Spaces'
  eyProj   = P 'O projeto' 'El proyecto' 'The project'
  eyFotos  = P 'Fotos' 'Fotos' 'Photos'
  eyFicha  = P 'Ficha técnica' 'Ficha técnica' 'Specifications'
  eyVideo  = P 'Vídeo' 'Video' 'Video'
  eyPlanta = P 'Planta' 'Plano' 'Floor plan'
  eyDentro = P 'Por dentro' 'Por dentro' 'Inside'
  dentroLead = P 'Gire o apartamento e toque nos números para ver cada ambiente.' 'Gira el departamento y toca los números para ver cada ambiente.' 'Turn the apartment around and tap the numbers to see each room.'
  eyOutras = P 'No mesmo prédio' 'En el mismo edificio' 'In the same building'
  h2Outras = P 'Outras unidades à venda.' 'Otras unidades a la venta.' 'Other units for sale.'
  voltaEsp = P 'Outras unidades' 'Otras unidades' 'Other units'
  verTodas = P 'Ver as <span data-u="nfotos">{n}</span> fotos' 'Ver las <span data-u="nfotos">{n}</span> fotos' 'See all <span data-u="nfotos">{n}</span> photos'
  verVideo = P 'Ver o vídeo' 'Ver el video' 'Watch the video'
  mEy      = P 'Antes de abrir o WhatsApp' 'Antes de abrir WhatsApp' 'Before opening WhatsApp'
  mH       = P 'Você já é atendido por um corretor?' '¿Ya te atiende un corredor?' 'Are you already working with a broker?'
  mYesB    = P 'Sim, já tenho corretor' 'Sí, ya tengo corredor' 'Yes, I have a broker'
  mYesS    = P 'Avisamos o seu corretor para seguir com o atendimento.' 'Le avisamos para que siga la atención.' "We'll let them know so they can continue."
  mNoB     = P 'Não, quero atendimento' 'No, quiero atención' "No, I'd like assistance"
  mNoS     = P 'Falo direto com o comercial da Reserva.' 'Hablo directo con ventas de Reserva.' "Talk directly to Reserva's sales team."
  mLab     = P 'Nome do seu corretor' 'Nombre de tu corredor' "Your broker's name"
  mPh      = P 'Ex.: Ana, imobiliária X' 'Ej.: Ana, inmobiliaria X' 'E.g. Ana, X Realty'
  mOpen    = P 'Abrir WhatsApp' 'Abrir WhatsApp' 'Open WhatsApp'
  fechar   = P 'Fechar' 'Cerrar' 'Close'
  lPriv    = P 'm² privativos' 'm² privados' 'm² private'
  lSuites  = P 'suítes' 'suites' 'suites'
  lVagas   = P 'vagas' 'cocheras' 'parking spaces'
  lVaga    = P 'vaga' 'cochera' 'parking space'
  lPraia   = P 'a pé da praia' 'a pie de la playa' 'walk to the beach'
  dPriv    = P 'Área privativa' 'Área privada' 'Private area'
  dTotal   = P 'Área total' 'Área total' 'Total area'
  dSuites  = P 'Suítes' 'Suites' 'Suites'
  dVagas   = P 'Vagas de garagem' 'Cocheras' 'Parking spaces'
  dEntrega = P 'Entrega' 'Entrega' 'Completion'
  dEnd     = P 'Endereço' 'Dirección' 'Address'
  dAndar   = P 'Andar' 'Piso' 'Floor'
  dTipo    = P 'Tipologia' 'Tipología' 'Type'
  dArq     = P 'Arquitetura' 'Arquitectura' 'Architecture'
  ilus     = P 'perspectiva ilustrativa' 'perspectiva ilustrativa' 'illustrative rendering'
}

# compra segura, por prédio
$COMPRA = @{
  mariscal = @(
    @{ b = P 'Matrícula individualizada' 'Matrícula individual' 'Individual property title'; p = P 'A unidade já tem matrícula própria no Registro de Imóveis.' 'La unidad ya tiene su propia matrícula en el Registro de la Propiedad.' 'The unit already has its own title at the Property Registry.' },
    @{ b = P 'Escritura imediata' 'Escritura inmediata' 'Immediate deed transfer'; p = P 'A escritura é feita sem espera de obra nem de documentação.' 'La escritura se firma sin esperar obra ni documentación.' 'The deed is signed with no wait for construction or paperwork.' },
    @{ b = P 'Pronto para morar' 'Listo para vivir' 'Ready to move in'; p = P 'O prédio foi entregue em 2023, antes do prazo. Você visita a unidade que vai comprar.' 'El edificio se entregó en 2023, antes del plazo. Visitas la unidad que vas a comprar.' 'The building was completed in 2023, ahead of schedule. You visit the very unit you are buying.' },
    @{ b = P 'Obra com capital próprio' 'Obra con capital propio' 'Built with our own capital'; p = P 'O Reserva Mariscal foi erguido com recursos da própria construtora, do início à entrega.' 'El Reserva Mariscal se construyó con recursos de la propia constructora, del inicio a la entrega.' "Reserva Mariscal was built with the builder's own funds, from groundbreaking to handover." },
    @{ b = P 'Financiamento bancário' 'Financiamiento bancario' 'Bank financing'; p = P 'Aceitamos financiamento bancário para a compra.' 'Aceptamos financiamiento bancario para la compra.' 'We accept bank financing for the purchase.' },
    @{ b = P 'Consórcio' 'Consorcio' 'Consórcio'; p = P 'Também aceitamos consórcio imobiliário como forma de pagamento.' 'También aceptamos consorcio inmobiliario (sistema brasileño de compra en grupo) como forma de pago.' 'We also accept a Brazilian real estate consórcio (pooled purchase plan) as payment.' }
  )
  araucaria = @(
    @{ b = P 'Incorporação registrada' 'Desarrollo registrado' 'Registered development'; p = P 'O prédio está registrado no Registro de Imóveis sob o <span style="white-space:nowrap">R2-46.545</span>. É esse registro que autoriza a venda das unidades na planta.' 'El edificio está inscrito en el Registro de la Propiedad con el número <span style="white-space:nowrap">R2-46.545</span>. Es esa inscripción la que autoriza la venta de las unidades en preventa.' 'The building is registered at the Property Registry under <span style="white-space:nowrap">R2-46.545</span>. That registration is what allows the units to be sold off-plan.' },
    @{ b = P 'Patrimônio de afetação' 'Patrimonio de afectación' 'Ring-fenced project funds'; p = P 'O dinheiro da obra fica separado das contas da construtora e só pode ser usado neste prédio.' 'El dinero de la obra queda separado de las cuentas de la constructora y solo puede usarse en este edificio.' "The project's money is kept apart from the builder's own accounts and can only be used on this building." },
    @{ b = P 'Obra acompanhada mês a mês' 'Obra seguida mes a mes' 'Progress you can follow'; p = P 'A evolução da obra é publicada todo mês na página do Reserva Araucária.' 'El avance de la obra se publica cada mes en la página del Reserva Araucária.' 'Construction progress is published every month on the Reserva Araucária page.' },
    @{ b = P 'Quem já entregou' 'Una constructora que entrega' 'A builder that delivers'; p = P 'A mesma construtora entregou o Reserva Mariscal em 2023, antes do prazo.' 'La misma constructora entregó el Reserva Mariscal en 2023, antes del plazo.' 'The same builder delivered Reserva Mariscal in 2023, ahead of schedule.' }
  )
}

# o que muda de um prédio para o outro
$PREDIO = @{
  mariscal = @{
    nome = 'Reserva Mariscal'; page = 'mariscal'
    head = '<link rel="preload" href="/fonts/cormorant-500-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/jost-400-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/css/fontes.css?v=1">'
    css  = @('css/site.css?v=149','css/revista-mariscal.css?v=5','css/empreendimento.css?v=26','css/mariscal-id.css?v=5','css/unidade.css?v=11')
    lugar = P 'Reserva Mariscal · Praia de Mariscal, Bombinhas' 'Reserva Mariscal · Playa de Mariscal, Bombinhas' 'Reserva Mariscal · Mariscal Beach, Bombinhas'
    conhecer = P 'Conhecer o Reserva Mariscal' 'Conocer el Reserva Mariscal' 'Discover Reserva Mariscal'
    end = 'Rua Andaluzita, 439'
    praiaMin = '2 min'
    entrega = P 'Prédio entregue em 2023, pronto para morar' 'Edificio entregado en 2023, listo para vivir' 'Building completed in 2023, ready to move in'
    praiaRow = @{ dt = P 'Praia de Mariscal' 'Playa de Mariscal' 'Mariscal Beach'; dd = P '150 m, 2 minutos a pé' '150 m, 2 minutos a pie' '150 m, a 2-minute walk' }
    avail = 'InStock'
    simb = '<img class="rm-simb" src="img/logo-rm-simbolo.png" alt="" width="449" height="449" loading="lazy">'
    lugarBloco = {
      $al = T (P 'A Praia de Mariscal' 'La Playa de Mariscal' 'Mariscal Beach')
      $alt = T (P 'Praia de Mariscal vista do alto' 'Playa de Mariscal vista desde lo alto' 'Mariscal Beach from above')
      $fr = T (P 'Da porta do prédio à areia, 2 minutos a pé.' 'De la puerta del edificio a la arena, 2 minutos a pie.' 'From the front door to the sand, a 2-minute walk.')
      return @"
<section class="rm-mar" aria-label="$al">
  <img src="img/mariscal-aerea.jpg" alt="$alt" width="2040" height="1146" loading="lazy" decoding="async">
  <div class="rm-mar-in rv">
    <img class="rm-simb" src="img/logo-rm-simbolo.png" alt="" width="449" height="449" loading="lazy">
    <p class="rm-frase">$fr</p>
  </div>
</section>
"@
    }
    ld = '{"@type":"ApartmentComplex","name":"Reserva Mariscal","url":"https://reservamariscal.com.br/mariscal.html","address":{"@type":"PostalAddress","streetAddress":"Rua Andaluzita, 439","addressLocality":"Bombinhas","addressRegion":"SC","addressCountry":"BR"}}'
  }
  araucaria = @{
    nome = 'Reserva Araucária'; page = 'araucaria'
    head = '<link rel="preload" href="/fonts/lato-400-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/jost-400-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/css/fontes.css?v=1">'
    css  = @('css/site.css?v=149','css/revista-mariscal.css?v=5','css/empreendimento.css?v=26','css/araucaria-id.css?v=8','css/unidade.css?v=11')
    lugar = P 'Reserva Araucária · Canto Grande, Bombinhas' 'Reserva Araucária · Canto Grande, Bombinhas' 'Reserva Araucária · Canto Grande, Bombinhas'
    conhecer = P 'Conhecer o Reserva Araucária' 'Conocer el Reserva Araucária' 'Discover Reserva Araucária'
    end = 'Avenida Araucária, 192'
    praiaMin = '3 min'
    entrega = P 'Setembro de 2028' 'Septiembre de 2028' 'September 2028'
    praiaRow = @{ dt = P 'Praia' 'Playa' 'Beach'; dd = P '3 minutos a pé, dos dois lados' '3 minutos a pie, a ambos lados' 'A 3-minute walk, on either side' }
    avail = 'PreSale'
    simb = '<img class="ara-simb" src="img/logos/araucaria-simbolo-cobre.png" alt="" width="329" height="283" loading="lazy">'
    lugarBloco = {
      $fr = T (P 'Entre dois mares, a três minutos da praia.' 'Entre dos mares, a tres minutos de la playa.' 'Between two seas, three minutes from the beach.')
      $nt = T (P 'Avenida Araucária, 192, no Canto Grande.' 'Avenida Araucária, 192, en Canto Grande.' 'Avenida Araucária, 192, in Canto Grande.')
      return @"
<section class="ara-mata" aria-label="Canto Grande">
  <img src="img/araucaria/id-floresta.jpg" alt="" width="4468" height="2611" loading="lazy" decoding="async">
  <div class="ara-mata-in rv">
    <img class="ara-simb" src="img/logos/araucaria-simbolo-cobre.png" alt="" width="329" height="283" loading="lazy">
    <p class="ara-frase">$fr</p>
    <p class="ara-nota">$nt</p>
  </div>
</section>
"@
    }
    ld = '{"@type":"ApartmentComplex","name":"Reserva Araucária","url":"https://reservamariscal.com.br/araucaria.html","address":{"@type":"PostalAddress","streetAddress":"Avenida Araucária, 192","addressLocality":"Bombinhas","addressRegion":"SC","addressCountry":"BR"}}'
  }
}

$lStd = P 'Pronto para o seu projeto.' 'Listo para tu proyecto.' 'Ready for your design.'
function Vazio($oque, $es, $en, $extra) {
  return P "$oque está com o acabamento entregue e sem mobília, pronto para receber o projeto de interiores$($extra.pt) de quem compra." "$es tiene las terminaciones entregadas y está sin muebles, listo para recibir el proyecto de interiores$($extra.es) de quien lo compre." "$en has its finishes in place and no furniture, ready for the buyer's own interior$($extra.en) design."
}
$semExtra = P '' '' ''
$fMar = 'img/unidades/mariscal-'

# Reserva Mariscal: quem assina, logo abaixo do título (como no Araucária) e repetido na ficha técnica.
# Na 302, que é o decorado, os nomes são da própria cobertura; nas outras, do prédio.
$marObra = @{ dt = P 'Construção' 'Construcción' 'Construction'; dd = P 'Reserva Mariscal Empreendimentos, com capital próprio' 'Reserva Mariscal Empreendimentos, con capital propio' 'Reserva Mariscal Empreendimentos, self-funded' }
$marArq = P 'Arq. Fernanda Consonni' 'Arq. Fernanda Consonni' 'Fernanda Consonni, architect'
$marQuem = @(
  @{ dt = P 'Interiores do prédio e das áreas comuns' 'Interiores del edificio y de las áreas comunes' 'Interiors of the building and common areas'; dd = $marArq },
  @{ dt = P 'Móveis das áreas comuns' 'Muebles de las áreas comunes' 'Common-area furniture'; dd = '4 Elementos' },
  $marObra
)
$marQuem302 = @(
  @{ dt = P 'Interiores' 'Interiores' 'Interiors'; dd = $marArq },
  @{ dt = P 'Mobiliário' 'Mobiliario' 'Furniture'; dd = P 'Curadoria 4 Elementos' 'Curaduría 4 Elementos' 'Curated by 4 Elementos' },
  $marObra
)
$marAcab = @{ dt = P 'Acabamento' 'Terminaciones' 'Finishes'; dd = P 'Piso vinílico nas áreas íntimas e persiana integrada' 'Piso vinílico en los dormitorios y persiana integrada' 'Vinyl flooring in the bedrooms and built-in blinds' }
$marMat = @{ dt = P 'Matrícula' 'Matrícula' 'Property title'; dd = P 'Individualizada, já no Registro de Imóveis' 'Individual, ya inscrita en el Registro de la Propiedad' 'Individual, already at the Property Registry' }
function MarFim($q) { return @($marAcab, 'entrega', $marMat) + $q + @('praia', 'end') }
$marCompraT = P 'Segurança da compra' 'Seguridad de la compra' 'A secure purchase'
# o prédio, numa seção curta entre a abertura e as fotos (mesmo texto nas quatro unidades; fatos de js/dados.js e de mariscal.html)
$marPredio = @{
  ey = P 'Áreas comuns' 'Áreas comunes' 'Shared spaces'
  h2 = P 'No mesmo prédio.' 'En el mismo edificio.' 'In the same building.'
  lead = P 'Quatorze apartamentos na Rua Andaluzita, a 150 metros da Praia de Mariscal. A fachada é de tijolo aparente, vidro e jardim vertical. A área de lazer foi entregue equipada, com salões mobiliados pela 4&nbsp;Elementos.' 'Catorce departamentos en la Rua Andaluzita, a 150 metros de Playa de Mariscal. La fachada es de ladrillo visto, vidrio y jardín vertical. El área de ocio se entregó equipada, con salones amueblados por 4&nbsp;Elementos.' 'Fourteen apartments on Rua Andaluzita, 150 metres from Mariscal Beach. The facade is exposed brick, glass and a vertical garden. The leisure area was handed over fully equipped, with lounges furnished by 4&nbsp;Elementos.'
  items = @(
    @{ b = P 'Hall de entrada' 'Hall de entrada' 'Entrance lobby'; p = P 'Madeira e pedra na porta de entrada. No hall, um estar para receber quem chega.' 'Madera y piedra en la puerta de entrada. En el hall, un estar para recibir a quien llega.' 'Timber and stone at the front door. In the lobby, a sitting area to welcome guests.' },
    @{ b = P 'Piscina e deck' 'Piscina y deck' 'Pool and deck'; p = P 'No térreo, a piscina tem deck de madeira e parede de pedra. O mesmo deck leva ao salão gourmet.' 'En la planta baja, la piscina tiene deck de madera y muro de piedra. El mismo deck lleva al salón gourmet.' 'On the ground floor, the pool has a timber deck and a stone wall. The same deck leads to the gourmet lounge.' },
    @{ b = P 'Salão gourmet' 'Salón gourmet' 'Gourmet lounge'; p = P 'Mesa longa com banco estofado, ilha de madeira e cozinha com churrasqueira. O salão se abre para o deck da piscina.' 'Mesa larga con banco tapizado, isla de madera y cocina con parrilla. El salón se abre al deck de la piscina.' 'A long table with an upholstered bench, a timber island and a kitchen with barbecue. The lounge opens onto the pool deck.' },
    @{ b = P 'Salão de jogos e espaço kids' 'Salón de juegos y espacio kids' "Games room and kids' area"; p = P 'Mesa de sinuca e cozinha integrada no salão de jogos. O espaço kids é um canto só das crianças.' 'Mesa de pool y cocina integrada en el salón de juegos. El espacio kids es un rincón solo para los niños.' "A pool table and an open kitchen in the games room. The kids' area is a corner of their own." },
    @{ b = P 'Box de praia' 'Box de playa' 'Beach storage'; p = P 'Um box de praia espaçoso para cadeiras e guarda-sol. A areia fica a 2 minutos a pé.' 'Un box de playa amplio para sillas y sombrilla. La arena está a 2 minutos a pie.' 'Generous storage for beach chairs and umbrellas. The sand is a 2-minute walk away.' },
    @{ b = P 'Elevador e garagem' 'Ascensor y garaje' 'Lift and parking'; p = P 'Elevador inteligente integrado à Alexa. As vagas têm ponto para carro elétrico.' 'Ascensor inteligente integrado a Alexa. Las cocheras tienen toma para auto eléctrico.' 'A smart lift integrated with Alexa. Parking spaces have charging points for electric cars.' }
  )
}

# ---------------------------------------------------------------- unidades do Reserva Mariscal
$UNIDADES = @(
  @{
    emp = 'mariscal'; un = '302'; slug = 'cobertura-302-reserva-mariscal'; beds = 3; area = 138.69; total = 216.69; vagas = 3
    nome   = P 'a cobertura 302 do Reserva Mariscal' 'el penthouse 302 del Reserva Mariscal' 'penthouse 302 at Reserva Mariscal'
    crumb  = P 'Cobertura 302' 'Penthouse 302' 'Penthouse 302'
    title  = P 'Cobertura duplex 302 decorada na Praia de Mariscal, Bombinhas | Reserva Mariscal' 'Penthouse dúplex 302 decorado en Playa de Mariscal, Bombinhas | Reserva Mariscal' 'Decorated duplex penthouse 302 at Mariscal Beach, Bombinhas | Reserva Mariscal'
    desc   = P 'Cobertura duplex com 3 suítes, 138,69 m² privativos, 3 vagas e terraço com hidromassagem e churrasqueira. Entregue decorada e mobiliada, a 150 m da Praia de Mariscal, em Bombinhas, SC. Pronta para morar.' 'Penthouse dúplex con 3 suites, 138,69 m² privados, 3 cocheras y terraza con hidromasaje y parrilla. Se entrega decorado y amueblado, a 150 m de Playa de Mariscal, en Bombinhas, Brasil. Listo para vivir.' 'Duplex penthouse with 3 suites, 138.69 m² of private area, 3 parking spaces and a terrace with hot tub and barbecue. Delivered decorated and furnished, 150 m from Mariscal Beach in Bombinhas, Brazil. Ready to move in.'
    ogt    = P 'Cobertura 302 | Reserva Mariscal' 'Penthouse 302 | Reserva Mariscal' 'Penthouse 302 | Reserva Mariscal'
    ogd    = P 'Cobertura duplex decorada, a 150 metros da Praia de Mariscal, em Bombinhas, SC.' 'Penthouse dúplex decorado, a 150 metros de Playa de Mariscal, en Bombinhas, Brasil.' 'Decorated duplex penthouse, 150 metres from Mariscal Beach in Bombinhas, Brazil.'
    h1     = P 'Cobertura 302,' 'Penthouse 302,' 'Penthouse 302,'
    h1em   = P 'no alto do Reserva Mariscal.' 'en lo alto del Reserva Mariscal.' 'at the top of Reserva Mariscal.'
    quem = $marQuem302; predio = $marPredio; compraT = $marCompraT
    texto  = P '138,69 m² privativos em dois pavimentos, com três suítes e três vagas de garagem. Living, jantar e cozinha formam um só ambiente, aberto para o terraço com hidromassagem e churrasqueira diante do morro. Entregue decorada e mobiliada, a 150 metros da Praia de Mariscal.' '138,69 m² privados en dos plantas, con tres suites y tres cocheras. Living, comedor y cocina forman un solo ambiente, abierto a la terraza con hidromasaje y parrilla frente al cerro. Se entrega decorado y amueblado, a 150 metros de Playa de Mariscal.' '138.69 m² of private area over two floors, with three suites and three parking spaces. Living, dining and kitchen form a single space that opens onto the terrace, with its hot tub and barbecue facing the hillside. Delivered decorated and furnished, 150 metres from Mariscal Beach.'
    st = 'decorado'; stTxt = P 'Decorada · à venda' 'Decorado · a la venta' 'Decorated · for sale'
    specs = @('priv','suites','vagas','praia')
    hero = @{ src = 'img/ensaio/04-terraco.jpg'; w = 2000; h = 1333; pos = '62% 50%'; alt = P 'Terraço da cobertura 302 com mesa externa, hidromassagem e vista para a mata' 'Terraza del penthouse 302 con mesa exterior, hidromasaje y vista a la vegetación' 'Terrace of penthouse 302 with outdoor table, hot tub and view of the greenery'; cap = P 'O terraço da 302' 'La terraza del 302' 'The terrace of 302' }
    amb = @{
      h2 = P 'Fotografada como está hoje.' 'Fotografiado tal como está hoy.' 'Photographed as it is today.'
      lead = P 'A cobertura foi decorada pelo escritório da arquiteta Fernanda Consonni, com mobiliário de curadoria da 4 Elementos. Quem compra recebe a chave com tudo no lugar.' 'El penthouse fue decorado por el estudio de la arquitecta Fernanda Consonni, con mobiliario de la curaduría de 4 Elementos. Quien compra recibe la llave con todo en su lugar.' "The penthouse was decorated by architect Fernanda Consonni's studio, with furniture curated by 4 Elementos. The buyer receives the keys with everything in place."
      items = @(
        @{ cls = 'full'; src = 'img/ensaio/02-jantar-terraco.jpg'; w = 2000; h = 1333; alt = P 'Mesa redonda de jantar da cobertura 302 com a porta aberta para o terraço' 'Mesa redonda de comedor del penthouse 302 con la puerta abierta a la terraza' 'Round dining table in penthouse 302 with the door open to the terrace'; sm = P 'Living e jantar' 'Living y comedor' 'Living and dining'; b = P 'A mesa diante da mata' 'La mesa frente a la vegetación' 'The table facing the forest'; p = P 'Living, jantar e cozinha num só ambiente. Quando a esquadria de alumínio se abre por inteiro, a mesa passa a fazer parte do terraço.' 'Living, comedor y cocina en un solo ambiente. Cuando la carpintería de aluminio se abre por completo, la mesa pasa a formar parte de la terraza.' 'Living, dining and kitchen in a single space. When the aluminium doors open fully, the table becomes part of the terrace.' },
        @{ cls = 's-l'; src = 'img/ensaio/03-suite.jpg'; w = 1600; h = 1067; alt = P 'Suíte da cobertura 302 com cabeceira de palhinha' 'Suite del penthouse 302 con cabecera de esterilla' 'Suite in penthouse 302 with a cane headboard'; sm = P 'Suíte' 'Suite' 'Suite'; b = P 'A suíte' 'La suite' 'The suite'; p = P 'Cabeceira de palhinha, piso vinílico amadeirado e armário com nichos abertos.' 'Cabecera de esterilla, piso vinílico símil madera y placard con nichos abiertos.' 'Cane headboard, wood-look vinyl flooring and a wardrobe with open niches.' },
        @{ cls = 's-r'; src = "$($fMar)302-61.jpg"; w = 1600; h = 1067; alt = P 'Hidromassagem do terraço da cobertura 302 com deck de madeira e o morro ao fundo' 'Hidromasaje de la terraza del penthouse 302 con deck de madera y el cerro al fondo' 'Hot tub on the terrace of penthouse 302 with timber deck and the hillside behind'; sm = P 'Terraço' 'Terraza' 'Terrace'; b = P 'O spa' 'El spa' 'The spa'; p = P 'Hidromassagem com deck de madeira, a céu aberto.' 'Hidromasaje con deck de madera, a cielo abierto.' 'Hot tub with a timber deck, open to the sky.' },
        @{ cls = 'l'; src = "$($fMar)302-57.jpg"; w = 1600; h = 1067; alt = P 'Churrasqueira e cozinha do terraço da cobertura 302, ao lado da mesa externa' 'Parrilla y cocina de la terraza del penthouse 302, junto a la mesa exterior' 'Barbecue and kitchen on the terrace of penthouse 302, next to the outdoor table'; sm = P 'Terraço' 'Terraza' 'Terrace'; b = P 'A cozinha ao ar livre' 'La cocina al aire libre' 'The outdoor kitchen'; p = P 'Churrasqueira, cooktop e pia no terraço, ao lado da mesa.' 'Parrilla, anafe y bacha en la terraza, junto a la mesa.' 'Barbecue, cooktop and sink on the terrace, next to the table.' }
      )
    }
    strip = @{ h2 = P 'Do hall do andar ao terraço.' 'Del hall del piso a la terraza.' 'From the floor lobby to the terrace.'; pick = '3,12,18,29,48,53,58,54'; n = 64 }
    ficha = @{
      h2 = P 'Cobertura duplex 302.' 'Penthouse dúplex 302.' 'Duplex penthouse 302.'
      rows = @(
        @{ dt = P 'Pavimentos' 'Plantas' 'Floors'; dd = P 'Dois, no alto do prédio' 'Dos, en lo alto del edificio' 'Two, at the top of the building' },
        @{ dt = P 'Terraço' 'Terraza' 'Terrace'; dd = P 'Com hidromassagem, churrasqueira, cooktop e pia' 'Con hidromasaje, parrilla, anafe y bacha' 'With hot tub, barbecue, cooktop and sink' }
      ) + (MarFim $marQuem302)
    }
    video = @{ file = 'video/apt-302.mp4'; poster = 'img/video/n-apt-302.jpg'; cover = 'img/cob302-spa.jpg?v=3'; t = P 'Cobertura 302 decorada' 'Penthouse 302 decorado' 'Decorated penthouse 302'; h2 = P 'Um passeio pela 302.' 'Un recorrido por el 302.' 'A walk through 302.'; p = P 'Do hall do andar ao terraço, decorada e mobiliada como está hoje.' 'Del hall del piso a la terraza, decorado y amueblado tal como está hoy.' 'From the floor lobby to the terrace, decorated and furnished as it is today.' }
    fim = P 'A cobertura 302 está decorada e pode ser visitada.' 'El penthouse 302 está decorado y se puede visitar.' 'Penthouse 302 is decorated and open for visits.'
  },
  @{
    emp = 'mariscal'; un = '304'; slug = 'cobertura-304-reserva-mariscal'; beds = 2; area = 87.62; total = 139.99; vagas = 2
    nome   = P 'a cobertura 304 do Reserva Mariscal' 'el penthouse 304 del Reserva Mariscal' 'penthouse 304 at Reserva Mariscal'
    crumb  = P 'Cobertura 304' 'Penthouse 304' 'Penthouse 304'
    title  = P 'Cobertura duplex 304 com vista para o mar na Praia de Mariscal, Bombinhas | Reserva Mariscal' 'Penthouse dúplex 304 con vista al mar en Playa de Mariscal, Bombinhas | Reserva Mariscal' 'Duplex penthouse 304 with sea view at Mariscal Beach, Bombinhas | Reserva Mariscal'
    desc   = P 'Cobertura duplex com 2 suítes, 87,62 m² privativos, 2 vagas e sacada envidraçada com churrasqueira e vista para o mar, a 150 m da Praia de Mariscal, em Bombinhas, SC. Pronta para morar.' 'Penthouse dúplex con 2 suites, 87,62 m² privados, 2 cocheras y balcón cerrado con parrilla y vista al mar, a 150 m de Playa de Mariscal, en Bombinhas, Brasil. Listo para vivir.' 'Duplex penthouse with 2 suites, 87.62 m² of private area, 2 parking spaces and a glazed balcony with barbecue and sea view, 150 m from Mariscal Beach in Bombinhas, Brazil. Ready to move in.'
    ogt    = P 'Cobertura 304 | Reserva Mariscal' 'Penthouse 304 | Reserva Mariscal' 'Penthouse 304 | Reserva Mariscal'
    ogd    = P 'Cobertura duplex com vista para o mar, a 150 metros da Praia de Mariscal, em Bombinhas, SC.' 'Penthouse dúplex con vista al mar, a 150 metros de Playa de Mariscal, en Bombinhas, Brasil.' 'Duplex penthouse with sea view, 150 metres from Mariscal Beach in Bombinhas, Brazil.'
    h1     = P 'Cobertura 304,' 'Penthouse 304,' 'Penthouse 304,'
    h1em   = P 'com o mar na sacada.' 'con el mar en el balcón.' 'with a sea view from the balcony.'
    quem = $marQuem; predio = $marPredio; compraT = $marCompraT
    texto  = P '87,62 m² privativos em dois pavimentos, com duas suítes e duas vagas de garagem. Embaixo, living e cozinha integrados se abrem para a sacada envidraçada, com churrasqueira e vista para o mar. Uma escada de degraus vazados leva às suítes, no pavimento de cima.' '87,62 m² privados en dos plantas, con dos suites y dos cocheras. Abajo, living y cocina integrados se abren al balcón cerrado, con parrilla y vista al mar. Una escalera de peldaños calados lleva a las suites, en la planta de arriba.' '87.62 m² of private area over two floors, with two suites and two parking spaces. Downstairs, the open-plan living room and kitchen lead onto the glazed balcony, with its barbecue and sea view. An open-tread staircase rises to the suites on the upper floor.'
    st = 'disponivel'; stTxt = P 'Disponível' 'Disponible' 'Available'
    specs = @('priv','suites','vagas','praia')
    hero = @{ src = "$($fMar)304-08.jpg"; w = 1600; h = 1067; pos = '50% 50%'; alt = P 'Sacada envidraçada da cobertura 304 com churrasqueira e vista para o mar' 'Balcón cerrado del penthouse 304 con parrilla y vista al mar' 'Glazed balcony of penthouse 304 with barbecue and sea view'; cap = P 'A sacada da 304' 'El balcón del 304' 'The balcony of 304' }
    amb = @{
      h2 = P 'Pronta para o seu projeto.' 'Listo para tu proyecto.' 'Ready for your design.'
      lead = P 'A cobertura está com o acabamento entregue e sem mobília, pronta para receber o projeto de interiores de quem compra.' 'El penthouse tiene las terminaciones entregadas y está sin muebles, listo para recibir el proyecto de interiores de quien lo compre.' "The penthouse has its finishes in place and no furniture, ready for the buyer's own interior design."
      items = @(
        @{ cls = 'full'; src = "$($fMar)304-10.jpg"; w = 1600; h = 1067; alt = P 'Vista do mar a partir da sacada da cobertura 304' 'Vista al mar desde el balcón del penthouse 304' 'Sea view from the balcony of penthouse 304'; sm = P 'Sacada' 'Balcón' 'Balcony'; b = P 'O mar à frente' 'El mar enfrente' 'The sea ahead'; p = P 'Da sacada, a vista passa por cima dos telhados de Mariscal até o mar.' 'Desde el balcón, la vista pasa por encima de los techos de Mariscal hasta el mar.' 'From the balcony, the view runs over the rooftops of Mariscal to the sea.' },
        @{ cls = 's-l'; src = "$($fMar)304-18.jpg"; w = 1600; h = 1070; alt = P 'Escada de degraus vazados da cobertura 304' 'Escalera de peldaños calados del penthouse 304' 'Open-tread staircase in penthouse 304'; sm = P 'Escada' 'Escalera' 'Staircase'; b = P 'A escada' 'La escalera' 'The staircase'; p = P 'Degraus vazados e corrimão em inox até o pavimento das suítes.' 'Peldaños calados y pasamanos de acero inoxidable hasta la planta de las suites.' 'Open treads and a stainless steel handrail up to the suites floor.' },
        @{ cls = 's-r'; src = "$($fMar)304-01.jpg"; w = 1600; h = 1065; alt = P 'Living da cobertura 304 aberto para a sacada envidraçada' 'Living del penthouse 304 abierto al balcón cerrado' 'Living room of penthouse 304 opening onto the glazed balcony'; sm = P 'Living' 'Living' 'Living room'; b = P 'O living' 'El living' 'The living room'; p = P 'Integrado à cozinha e aberto para a sacada envidraçada.' 'Integrado a la cocina y abierto al balcón cerrado.' 'Open to the kitchen and to the glazed balcony.' }
      )
    }
    strip = @{ h2 = P 'Os dois pavimentos.' 'Las dos plantas.' 'Both floors.'; pick = '1,4,5,8,13,16,21,18'; n = 28 }
    ficha = @{
      h2 = P 'Cobertura duplex 304.' 'Penthouse dúplex 304.' 'Duplex penthouse 304.'
      rows = @(
        @{ dt = P 'Pavimentos' 'Plantas' 'Floors'; dd = P 'Dois, no último andar' 'Dos, en el último piso' 'Two, on the top floor' },
        @{ dt = P 'Sacada' 'Balcón' 'Balcony'; dd = P 'Envidraçada, com churrasqueira e vista para o mar' 'Cerrado con vidrio, con parrilla y vista al mar' 'Glazed, with barbecue and sea view' }
      ) + (MarFim $marQuem)
    }
    video = @{ file = 'video/apt-304.mp4'; poster = 'img/video/c-c304.jpg'; cover = 'img/video/c-c304.jpg'; t = P 'Cobertura 304' 'Penthouse 304' 'Penthouse 304'; h2 = P 'Um passeio pela 304.' 'Un recorrido por el 304.' 'A walk through 304.'; p = P 'Do living à sacada com vista para o mar.' 'Del living al balcón con vista al mar.' 'From the living room to the sea-view balcony.' }
    fim = P 'A cobertura 304 está pronta e pode ser visitada.' 'El penthouse 304 está listo y se puede visitar.' 'Penthouse 304 is ready and open for visits.'
  },
  @{
    emp = 'mariscal'; un = '203'; slug = 'apartamento-203-reserva-mariscal'; beds = 2; area = 82.67; total = 133.98; vagas = 2
    nome   = P 'o apartamento 203 do Reserva Mariscal' 'el departamento 203 del Reserva Mariscal' 'apartment 203 at Reserva Mariscal'
    crumb  = P 'Apartamento 203' 'Departamento 203' 'Apartment 203'
    title  = P 'Apartamento 203 com 2 suítes na Praia de Mariscal, Bombinhas | Reserva Mariscal' 'Departamento 203 con 2 suites en Playa de Mariscal, Bombinhas | Reserva Mariscal' 'Apartment 203 with 2 suites at Mariscal Beach, Bombinhas | Reserva Mariscal'
    desc   = P 'Apartamento com 2 suítes, 82,67 m² privativos, 2 vagas, um box e living com churrasqueira e vista para o morro, a 150 m da Praia de Mariscal, em Bombinhas, SC. Pronto para morar.' 'Departamento con 2 suites, 82,67 m² privados, 2 cocheras, un box y living con parrilla y vista al cerro, a 150 m de Playa de Mariscal, en Bombinhas, Brasil. Listo para vivir.' 'Apartment with 2 suites, 82.67 m² of private area, 2 parking spaces, a storage unit and a living room with barbecue and hillside view, 150 m from Mariscal Beach in Bombinhas, Brazil. Ready to move in.'
    ogt    = P 'Apartamento 203 | Reserva Mariscal' 'Departamento 203 | Reserva Mariscal' 'Apartment 203 | Reserva Mariscal'
    ogd    = P 'Apartamento com 2 suítes, a 150 metros da Praia de Mariscal, em Bombinhas, SC.' 'Departamento con 2 suites, a 150 metros de Playa de Mariscal, en Bombinhas, Brasil.' 'Two-suite apartment, 150 metres from Mariscal Beach in Bombinhas, Brazil.'
    h1     = P 'Apartamento 203,' 'Departamento 203,' 'Apartment 203,'
    h1em   = P 'com o morro à janela.' 'con el cerro en la ventana.' 'with the hillside at the window.'
    quem = $marQuem; predio = $marPredio; compraT = $marCompraT
    texto  = P '82,67 m² privativos no 2º andar, com duas suítes. Sala, jantar e churrasqueira dividem o mesmo living, aberto por uma janela ampla para o verde do morro. A Praia de Mariscal fica a 150 metros da porta do prédio.' '82,67 m² privados en el 2.º piso, con dos suites. Sala, comedor y parrilla comparten el mismo living, abierto por una amplia ventana al verde del cerro. Playa de Mariscal está a 150 metros de la puerta del edificio.' '82.67 m² of private area on the 2nd floor, with two suites. Lounge, dining and barbecue share one living room, opened by a wide window onto the green hillside. Mariscal Beach is 150 metres from the front door.'
    st = 'disponivel'; stTxt = P 'Disponível' 'Disponible' 'Available'
    specs = @('priv','suites','vagas','praia')
    hero = @{ src = "$($fMar)203-04.jpg"; w = 1600; h = 1067; pos = '55% 50%'; alt = P 'Living do apartamento 203 com churrasqueira e janela ampla para o morro' 'Living del departamento 203 con parrilla y amplia ventana al cerro' 'Living room of apartment 203 with barbecue and a wide window onto the hillside'; cap = P 'O living da 203' 'El living de la 203' 'The living room of 203' }
    amb = @{
      h2 = $lStd
      lead = Vazio 'O apartamento' 'El departamento' 'The apartment' $semExtra
      items = @(
        @{ cls = 'full'; src = "$($fMar)203-27.jpg"; w = 1600; h = 1069; alt = P 'Living do apartamento 203 visto da entrada, com a janela para o morro' 'Living del departamento 203 visto desde la entrada, con la ventana al cerro' 'Living room of apartment 203 seen from the entrance, with the window onto the hillside'; sm = P 'Living' 'Living' 'Living room'; b = P 'O living' 'El living' 'The living room'; p = P 'Visto da entrada, com a janela para o morro ao fundo.' 'Visto desde la entrada, con la ventana al cerro al fondo.' 'Seen from the entrance, with the window onto the hillside at the far end.' },
        @{ cls = 's-l'; src = "$($fMar)203-06.jpg"; w = 1600; h = 1067; alt = P 'Churrasqueira dentro do living do apartamento 203' 'Parrilla dentro del living del departamento 203' 'Barbecue inside the living room of apartment 203'; sm = P 'Living' 'Living' 'Living room'; b = P 'A churrasqueira' 'La parrilla' 'The barbecue'; p = P 'Dentro do living, para receber sem sair da sala.' 'Dentro del living, para recibir sin salir de la sala.' 'Inside the living room, for entertaining without leaving it.' },
        @{ cls = 's-r'; src = "$($fMar)203-08.jpg"; w = 1600; h = 1067; alt = P 'Janela da sala do apartamento 203 com vista para a mata do morro' 'Ventana de la sala del departamento 203 con vista a la vegetación del cerro' 'Living room window of apartment 203 looking onto the hillside forest'; sm = P 'Vista' 'Vista' 'View'; b = P 'O verde à janela' 'El verde en la ventana' 'Green at the window'; p = P 'A mata do morro, vista da sala.' 'La vegetación del cerro, vista desde la sala.' 'The hillside forest, seen from the living room.' }
      )
    }
    strip = @{ h2 = P 'Da porta de entrada às suítes.' 'De la puerta de entrada a las suites.' 'From the front door to the suites.'; pick = '0,2,4,14,12,18,22,8'; n = 27 }
    ficha = @{
      h2 = P 'Apartamento 203.' 'Departamento 203.' 'Apartment 203.'
      rows = @(
        @{ dt = P 'Box' 'Box' 'Storage unit'; dd = P 'Um box privativo' 'Un box privado' 'One private storage unit' },
        @{ dt = $UI.dAndar; dd = P '2º andar' '2.º piso' '2nd floor' },
        @{ dt = P 'Living' 'Living' 'Living room'; dd = P 'Com churrasqueira e vista para o morro' 'Con parrilla y vista al cerro' 'With barbecue and hillside view' }
      ) + (MarFim $marQuem)
    }
    video = @{ file = 'video/tipo-203.mp4'; poster = 'img/video/c-t203.jpg'; cover = 'img/video/c-t203.jpg'; t = P 'Apartamento 203' 'Departamento 203' 'Apartment 203'; h2 = P 'Um passeio pela 203.' 'Un recorrido por la 203.' 'A walk through 203.'; p = P 'Da porta de entrada ao living com vista para o morro.' 'De la puerta de entrada al living con vista al cerro.' 'From the front door to the living room with its hillside view.' }
    fim = P 'O apartamento 203 está pronto e pode ser visitado.' 'El departamento 203 está listo y se puede visitar.' 'Apartment 203 is ready and open for visits.'
  },
  @{
    emp = 'mariscal'; un = '102'; slug = 'garden-102-reserva-mariscal'; beds = 3; area = 151.00; total = 216.97
    nome   = P 'o Garden 102 do Reserva Mariscal' 'el Garden 102 del Reserva Mariscal' 'garden unit 102 at Reserva Mariscal'
    crumb  = P 'Garden 102' 'Garden 102' 'Garden 102'
    title  = P 'Garden 102 com jardim privativo na Praia de Mariscal, Bombinhas | Reserva Mariscal' 'Garden 102 con jardín privado en Playa de Mariscal, Bombinhas | Reserva Mariscal' 'Garden unit 102 with private garden at Mariscal Beach, Bombinhas | Reserva Mariscal'
    desc   = P 'Garden com 3 suítes, 151 m² privativos, deck de madeira com churrasqueira e jardim gramado, a 150 m da Praia de Mariscal, em Bombinhas, SC. Pronto para morar.' 'Garden con 3 suites, 151 m² privados, deck de madera con parrilla y jardín de césped, a 150 m de Playa de Mariscal, en Bombinhas, Brasil. Listo para vivir.' 'Garden unit with 3 suites, 151 m² of private area, a timber deck with barbecue and a lawn garden, 150 m from Mariscal Beach in Bombinhas, Brazil. Ready to move in.'
    ogt    = P 'Garden 102 | Reserva Mariscal' 'Garden 102 | Reserva Mariscal' 'Garden unit 102 | Reserva Mariscal'
    ogd    = P 'Garden com deck e jardim privativos, a 150 metros da Praia de Mariscal, em Bombinhas, SC.' 'Garden con deck y jardín privados, a 150 metros de Playa de Mariscal, en Bombinhas, Brasil.' 'Garden unit with private deck and garden, 150 metres from Mariscal Beach in Bombinhas, Brazil.'
    h1     = P 'Garden 102,' 'Garden 102,' 'Garden 102,'
    h1em   = P 'com deck e jardim privativos.' 'con deck y jardín privados.' 'with a private deck and garden.'
    quem = $marQuem; predio = $marPredio; compraT = $marCompraT
    texto  = P '151 m² privativos em dois níveis, com três suítes, a maior planta do Reserva Mariscal. Portas de correr abrem a sala para o deck de madeira, com churrasqueira e jardim gramado. A escada com corrimão inox leva às suítes do mezanino, uma delas com janela ampla para o morro.' '151 m² privados en dos niveles, con tres suites, la planta más amplia del Reserva Mariscal. Puertas corredizas abren la sala al deck de madera, con parrilla y jardín de césped. La escalera con pasamanos de acero inoxidable lleva a las suites del entrepiso, una de ellas con amplia ventana al cerro.' '151 m² of private area on two levels, with three suites, the largest floor plan at Reserva Mariscal. Sliding doors open the living room onto the timber deck, with barbecue and lawn garden. A staircase with a stainless steel handrail leads to the mezzanine suites, one of them with a wide window onto the hillside.'
    st = 'disponivel'; stTxt = P 'Disponível' 'Disponible' 'Available'
    specs = @('priv','suites','praia')
    hero = @{ src = "$($fMar)102-01.jpg"; w = 1600; h = 1067; pos = '40% 50%'; alt = P 'Deck de madeira com churrasqueira e jardim gramado do Garden 102' 'Deck de madera con parrilla y jardín de césped del Garden 102' 'Timber deck with barbecue and lawn garden of garden unit 102'; cap = P 'O jardim da 102' 'El jardín de la 102' 'The garden of 102' }
    amb = @{
      h2 = $lStd
      lead = Vazio 'O garden' 'El garden' 'The garden unit' (P ' e o paisagismo' ' y el paisajismo' ' and landscape')
      items = @(
        @{ cls = 'full'; src = "$($fMar)102-02.jpg"; w = 1600; h = 1067; alt = P 'Jardim gramado e deck de madeira do Garden 102' 'Jardín de césped y deck de madera del Garden 102' 'Lawn garden and timber deck of garden unit 102'; sm = P 'Jardim' 'Jardín' 'Garden'; b = P 'O jardim' 'El jardín' 'The garden'; p = P 'Gramado e deck de madeira, junto às portas de correr da sala.' 'Césped y deck de madera, junto a las puertas corredizas de la sala.' "Lawn and timber deck, right by the living room's sliding doors." },
        @{ cls = 's-l'; src = "$($fMar)102-05.jpg"; w = 1600; h = 1067; alt = P 'Escada com corrimão inox do Garden 102' 'Escalera con pasamanos de acero inoxidable del Garden 102' 'Staircase with stainless steel handrail in garden unit 102'; sm = P 'Escada' 'Escalera' 'Staircase'; b = P 'A escada' 'La escalera' 'The staircase'; p = P 'Corrimão em inox até as suítes do mezanino.' 'Pasamanos de acero inoxidable hasta las suites del entrepiso.' 'Stainless steel handrail up to the mezzanine suites.' },
        @{ cls = 's-r'; src = "$($fMar)102-09.jpg"; w = 2400; h = 1600; alt = P 'Suíte do mezanino do Garden 102 com janela para o morro' 'Suite del entrepiso del Garden 102 con ventana al cerro' 'Mezzanine suite of garden unit 102 with a window onto the hillside'; sm = P 'Suíte' 'Suite' 'Suite'; b = P 'A suíte do mezanino' 'La suite del entrepiso' 'The mezzanine suite'; p = P 'Janela ampla voltada para o morro.' 'Amplia ventana orientada al cerro.' 'A wide window facing the hillside.' }
      )
    }
    strip = @{ h2 = P 'Do jardim às suítes.' 'Del jardín a las suites.' 'From the garden to the suites.'; pick = '0,2,3,4,5,6,7,9'; n = 10 }
    ficha = @{
      h2 = P 'Garden 102.' 'Garden 102.' 'Garden unit 102.'
      rows = @(
        @{ dt = $UI.dTipo; dd = P 'Garden, com deck e jardim privativos' 'Garden, con deck y jardín privados' 'Garden unit, with private deck and garden' },
        @{ dt = P 'Níveis' 'Niveles' 'Levels'; dd = P 'Dois, com mezanino' 'Dos, con entrepiso' 'Two, with mezzanine' }
      ) + (MarFim $marQuem)
    }
    video = @{ file = 'video/garden-102.mp4'; poster = 'img/video/n-garden-102.jpg'; cover = 'img/video/n-garden-102.jpg'; t = P 'Garden 102' 'Garden 102' 'Garden unit 102'; h2 = P 'O garden em vídeo.' 'El garden en video.' 'The garden unit on video.'; p = P 'Apresentado por Alfredo, corretor da VRM Imóveis.' 'Presentado por Alfredo, corredor de VRM Imóveis.' 'Presented by Alfredo, a broker at VRM Imóveis.' }
    fim = P 'O Garden 102 está pronto e pode ser visitado.' 'El Garden 102 está listo y se puede visitar.' 'Garden unit 102 is ready and open for visits.'
  }
)

# ---------------------------------------------------------------- unidades do Reserva Araucária (por tipologia)
$fA = 'img/araucaria/'
$araAmb = {
  return @{
    h2 = P 'Imagens do projeto.' 'Imágenes del proyecto.' 'Project images.'
    lead = P 'Perspectivas ilustrativas das áreas comuns, da piscina no rooftop à entrada pela Avenida Araucária.' 'Perspectivas ilustrativas de las áreas comunes, de la piscina en el rooftop a la entrada por la Avenida Araucária.' 'Illustrative renderings of the shared spaces, from the rooftop pool to the entrance on Avenida Araucária.'
    items = @(
      @{ cls = 'full'; src = 'img/araucaria-piscina.jpg'; w = 2000; h = 1125; alt = P 'Piscina climatizada no rooftop do Reserva Araucária, perspectiva ilustrativa' 'Piscina climatizada en el rooftop del Reserva Araucária, perspectiva ilustrativa' 'Heated rooftop pool at Reserva Araucária, illustrative rendering'; sm = P 'Rooftop · perspectiva ilustrativa' 'Rooftop · perspectiva ilustrativa' 'Rooftop · illustrative rendering'; b = P 'A piscina climatizada' 'La piscina climatizada' 'The heated pool'; p = P 'No último andar, aberta para os dois mares.' 'En el último piso, abierta a los dos mares.' 'On the top floor, open to both seas.' },
      @{ cls = 's-l'; src = "$($fA)fachada-noturna.jpg"; w = 1800; h = 1298; alt = P 'Entrada do Reserva Araucária à noite, perspectiva ilustrativa' 'Entrada del Reserva Araucária de noche, perspectiva ilustrativa' 'Reserva Araucária entrance at night, illustrative rendering'; sm = P 'Entrada · perspectiva ilustrativa' 'Entrada · perspectiva ilustrativa' 'Entrance · illustrative rendering'; b = P 'A chegada' 'La llegada' 'The arrival'; p = P 'O prédio na Avenida Araucária, à noite.' 'El edificio sobre la Avenida Araucária, de noche.' 'The building on Avenida Araucária, at night.' },
      @{ cls = 's-r'; src = 'img/araucaria-salao.jpg'; w = 2500; h = 1875; alt = P 'Salão gourmet do rooftop do Reserva Araucária, perspectiva ilustrativa' 'Salón gourmet del rooftop del Reserva Araucária, perspectiva ilustrativa' 'Rooftop gourmet lounge at Reserva Araucária, illustrative rendering'; sm = P 'Rooftop · perspectiva ilustrativa' 'Rooftop · perspectiva ilustrativa' 'Rooftop · illustrative rendering'; b = P 'O salão gourmet' 'El salón gourmet' 'The gourmet lounge'; p = P 'No mesmo andar da piscina, aberto para o terraço.' 'En el mismo piso de la piscina, abierto a la terraza.' 'On the same floor as the pool, opening onto the terrace.' }
    )
  }
}
$araVideo = @{ file = 'video/plantas-araucaria.mp4'; poster = 'img/video/v-plantas.jpg'; cover = 'img/video/v-plantas.jpg'; t = P 'Plantas comentadas' 'Planos comentados' 'Floor plans explained'; h2 = P 'As plantas comentadas.' 'Los planos comentados.' 'The floor plans, explained.'; p = P 'Apartamentos de 1 dormitório e de 2 suítes, além das coberturas, explicados em vídeo.' 'Departamentos de 1 dormitorio y de 2 suites, además de los penthouses, explicados en video.' 'One-bedroom, two-suite and penthouse layouts, explained on video.' }
$araAssina = P 'Projeto de Cibeli Spolti Arquitetura, entrega em setembro de 2028.' 'Proyecto de Cibeli Spolti Arquitetura, entrega en septiembre de 2028.' 'Designed by Cibeli Spolti Arquitetura, completion in September 2028.'
$araFim = P 'Conheça o Reserva Araucária de perto.' 'Conoce el Reserva Araucária de cerca.' 'See Reserva Araucária up close.'
# quem assina, logo abaixo do título (como a ficha de uma peça assinada) e repetido na ficha técnica
$araQuem = @(
  @{ dt = P 'Projeto arquitetônico' 'Proyecto arquitectónico' 'Architecture'; dd = 'Cibeli Spolti Arquitetura' },
  @{ dt = P 'Interiores do prédio e decorado' 'Interiores del edificio y unidad modelo' 'Building interiors and show unit'; dd = 'VOO Arquitetura' },
  @{ dt = P 'Móveis das áreas comuns' 'Muebles de las áreas comunes' 'Common-area furniture'; dd = '4 Elementos' }
)
$araIncRow = @{ dt = P 'Incorporação' 'Desarrollo' 'Development'; dd = P 'Registrada, R2-46.545, com patrimônio de afetação' 'Registrado, R2-46.545, con patrimonio de afectación' 'Registered, R2-46.545, with ring-fenced funds' }
$araFichaFim = @('entrega') + $araQuem + @($araIncRow, 'praia', 'end')
# o prédio, numa seção curta entre a abertura e as imagens do projeto (mesmo texto em todas as unidades)
$araPredio = @{
  ey = P 'Áreas comuns' 'Áreas comunes' 'Shared spaces'
  h2 = P 'No mesmo prédio.' 'En el mismo edificio.' 'In the same building.'
  lead = P 'Um edifício boutique de seis pavimentos, entre dois mares, a três minutos a pé da praia. Os interiores das áreas comuns são da VOO Arquitetura.' 'Un edificio boutique de seis plantas, entre dos mares, a tres minutos a pie de la playa. Los interiores de las áreas comunes son de VOO Arquitetura.' 'A six-storey boutique building between two seas, a three-minute walk from the beach. The interiors of the shared spaces are by VOO Arquitetura.'
  items = @(
    @{ b = P 'Rooftop com piscina climatizada' 'Rooftop con piscina climatizada' 'Rooftop with heated pool'; p = P 'No último andar, a piscina de água aquecida tem vista panorâmica para os dois mares. Ao lado ficam a prainha infantil e o spa.' 'En el último piso, la piscina de agua climatizada tiene vista panorámica a los dos mares. Al lado están la playita infantil y el spa.' "On the top floor, the heated pool has a panoramic view of both seas. Next to it are the children's splash area and the spa." },
    @{ b = P 'Salão gourmet' 'Salón gourmet' 'Gourmet lounge'; p = P 'Também no rooftop, com mobiliário selecionado pela 4&nbsp;Elementos. O terraço ao lado recebe o pôr do sol.' 'También en el rooftop, con mobiliario seleccionado por 4&nbsp;Elementos. La terraza de al lado recibe la puesta de sol.' 'Also on the rooftop, with furniture selected by 4&nbsp;Elementos. The terrace beside it catches the sunset.' },
    @{ b = P 'Minimercado 24 horas' 'Minimercado 24 horas' '24-hour mini market'; p = P 'Autônomo, aberto dia e noite e só para os moradores do prédio.' 'Autónomo, abierto día y noche y solo para los residentes del edificio.' "Self-service, open day and night, for the building's residents only." },
    @{ b = P 'Box de praia' 'Box de playa' 'Beach storage'; p = P 'Um espaço para guardar cadeiras e guarda-sol, com banheiro no hall. O dia na areia começa no próprio prédio.' 'Un espacio para guardar sillas y sombrilla, con baño en el hall. El día en la arena empieza en el propio edificio.' 'A place to keep beach chairs and umbrellas, with a washroom in the lobby. A day on the sand starts in the building itself.' }
  )
}
$araCompraT = P 'Segurança da compra' 'Seguridad de la compra' 'A secure purchase'

# "por dentro" em 3D: quem liga é window.DENTRO_LIGADAS, em js/maquete-dentro-dados.js (o único lugar para mexer). Aqui a lista só é lida
# e copiada para js/dados.js, que monta a galeria. Fora da lista, a página da unidade sai igual à de antes.
$dd = [IO.File]::ReadAllText((Join-Path $root 'js/maquete-dentro-dados.js'), $enc)
$dm = [regex]::Match($dd, '(?m)^window\.DENTRO_LIGADAS\s*=\s*\[([^\]]*)\]')
if (-not $dm.Success) { throw 'Nao achei window.DENTRO_LIGADAS em js/maquete-dentro-dados.js' }
$LIGADAS = @([regex]::Matches($dm.Groups[1].Value, '\d{3}') | ForEach-Object { $_.Value })
# quantas fotos cada tipo ganha na galeria quando ligado (as listas estão em js/dados.js)
$nDentro = @{ 'flat' = 5; '2s01' = 8; 'cob601' = 11; 'cob603' = 11 }

$ARA = @(
  @{ un = '301'; t = '2s01'; andar = 3; priv = 74.10; total = 119.20; vagas = 2 }, @{ un = '401'; t = '2s01'; andar = 4; priv = 74.10; total = 119.20; vagas = 2 }, @{ un = '501'; t = '2s01'; andar = 5; priv = 74.10; total = 119.20; vagas = 2 },
  @{ un = '302'; t = 'deco'; andar = 3; priv = 41.33; total = 41.33; vagas = 1 },
  @{ un = '306'; t = '2s06'; andar = 3; priv = 89.63; total = 144.90; vagas = 2 },
  @{ un = '308'; t = 'flat'; andar = 3; priv = 42.55; total = 68.40; vagas = 1 }, @{ un = '309'; t = 'flat'; andar = 3; priv = 42.65; total = 68.60; vagas = 1 }, @{ un = '408'; t = 'flat'; andar = 4; priv = 42.55; total = 68.50; vagas = 1 }, @{ un = '409'; t = 'flat'; andar = 4; priv = 42.65; total = 68.60; vagas = 1 },
  @{ un = '601'; t = 'cob601'; andar = 6; priv = 107.89; total = 158.40; vagas = 2 }, @{ un = '603'; t = 'cob603'; andar = 6; priv = 79.86; total = 79.90; vagas = 2 }
)
# foto de abertura dos apartamentos sem mobília: a sala em 3D (img/araucaria/dentro/<planta>/sala.jpg), virada nos espelhados
$heroSala = {
  param($planta, $pos, $vira, $v)
  @{ src = "$($fA)dentro/$planta/sala.jpg" + $(if ($vira) { '#espelho' } else { '' }); w = 1800; h = 1125; pos = $pos; vira = $vira
    alt = Fill (P 'Sala do apartamento {un} sem mobília, imagem ilustrativa' 'Living del departamento {un} sin muebles, imagen ilustrativa' 'Living room of apartment {un}, unfurnished, illustrative image') $v
    cap = Fill (P 'Sala do {un}, imagem ilustrativa' 'Living del {un}, imagen ilustrativa' 'Living room of {un}, illustrative image') $v }
}
foreach ($a in $ARA) {
  $un = $a.un; $n = $a.andar
  $pp = @{ pt = ([double]$a.priv).ToString('N2',[Globalization.CultureInfo]::GetCultureInfo('pt-BR')); en = ([double]$a.priv).ToString('N2',[Globalization.CultureInfo]::GetCultureInfo('en-US')) }
  $nth = @{ 3 = '3rd'; 4 = '4th'; 5 = '5th'; 6 = '6th' }[$n]
  $v = @{ un = $un; n = $n; priv = $pp.pt; privEn = $pp.en; nth = $nth }
  $u = @{ emp = 'araucaria'; un = $un; assina = $araAssina; quem = $araQuem; predio = $araPredio; compraT = $araCompraT; st = 'disponivel'; stTxt = P 'Disponível' 'Disponible' 'Available'; video = $araVideo; fim = $araFim; area = $a.priv; total = $a.total; vagas = $a.vagas }
  $ligada = $LIGADAS -contains $un
  # apartamento sem mobília, por dentro (o 302 e o 306 têm a linha deles mais abaixo)
  if ($ligada -and $nDentro.ContainsKey($a.t)) {
    if ($a.t -like 'cob*') {
      $u.dentro = @{ id = $un; h2 = Fill (P 'A {un} por dentro.' 'El {un} por dentro.' 'Inside {un}.') $v; lead = P 'Gire a cobertura e toque nos números para ver cada ambiente.' 'Gira el penthouse y toca los números para ver cada ambiente.' 'Turn the penthouse around and tap the numbers to see each room.' }
    } else {
      $u.dentro = @{ id = $un; h2 = Fill (P 'O {un} por dentro.' 'El {un} por dentro.' 'Inside {un}.') $v; lead = P 'Gire o apartamento e toque nos números para ver cada ambiente.' 'Gira el departamento y toca los números para ver cada ambiente.' 'Turn the apartment around and tap the numbers to see each room.' }
    }
  }
  switch ($a.t) {
    { $_ -like '2s*' } {
      $u.slug = "apartamento-$un-reserva-araucaria"; $u.beds = 2
      $u.nome  = Fill (P 'o apartamento {un} do Reserva Araucária' 'el departamento {un} del Reserva Araucária' 'apartment {un} at Reserva Araucária') $v
      $u.crumb = Fill (P 'Apartamento {un}' 'Departamento {un}' 'Apartment {un}') $v
      $u.title = Fill (P 'Apartamento {un} com 2 suítes no Canto Grande, Bombinhas | Reserva Araucária' 'Departamento {un} con 2 suites en Canto Grande, Bombinhas | Reserva Araucária' 'Apartment {un} with 2 suites in Canto Grande, Bombinhas | Reserva Araucária') $v
      $u.desc  = Fill (P 'Apartamento de 2 suítes com {priv} m² privativos e 2 vagas, no {n}º andar do Reserva Araucária, a 3 minutos a pé da praia no Canto Grande, Bombinhas, SC. Entrega em setembro de 2028.' 'Departamento de 2 suites con {priv} m² privados y 2 cocheras, en el piso {n} del Reserva Araucária, a 3 minutos a pie de la playa en Canto Grande, Bombinhas, Brasil. Entrega en septiembre de 2028.' 'Two-suite apartment with {privEn} m² of private area and 2 parking spaces, on the {nth} floor of Reserva Araucária, a 3-minute walk from the beach in Canto Grande, Bombinhas, Brazil. Completion in September 2028.') $v
      $u.ogt   = Fill (P 'Apartamento {un} | Reserva Araucária' 'Departamento {un} | Reserva Araucária' 'Apartment {un} | Reserva Araucária') $v
      $u.ogd   = Fill (P 'Apartamento de 2 suítes no Canto Grande, a 3 minutos a pé da praia, em Bombinhas, SC.' 'Departamento de 2 suites en Canto Grande, a 3 minutos a pie de la playa, en Bombinhas, Brasil.' 'Two-suite apartment in Canto Grande, a 3-minute walk from the beach, in Bombinhas, Brazil.') $v
      $u.h1    = Fill (P 'Apartamento {un},' 'Departamento {un},' 'Apartment {un},') $v
      $u.specs = @('priv','suites','vagas','praia')
      $u.hero  = @{ src = "$($fA)2s-living.jpg"; w = 1600; h = 1166; pos = '50% 50%'; alt = P 'Living do apartamento de 2 suítes, perspectiva ilustrativa' 'Living del departamento de 2 suites, perspectiva ilustrativa' 'Living room of the two-suite apartment, illustrative rendering'; cap = P 'Living, perspectiva ilustrativa' 'Living, perspectiva ilustrativa' 'Living room, illustrative rendering' }
      # ligada, a capa é a sala em 3D do próprio apartamento (o 401 e o 501 têm a mesma planta do 301)
      if ($ligada) { $u.hero = & $heroSala '301' '40% 50%' $false $v }
      $andar2 = @{ dt = $UI.dAndar; dd = Fill (P '{n}º andar' '{n}' '{nth} floor') $v }
      $dAmb = P 'Ambientes' 'Ambientes' 'Rooms'
      if ($a.t -eq '2s01') {
        $u.h1em  = Fill (P 'duas suítes no {n}º andar.' 'dos suites en el piso {n}.' 'two suites on the {nth} floor.') $v
        $u.texto = Fill (P '{priv} m² privativos, com living, jantar e cozinha integrados e abertos para a sacada. Duas vagas de garagem e entrega em setembro de 2028.' '{priv} m² privados, con living, comedor y cocina integrados y abiertos al balcón. Dos cocheras y entrega en septiembre de 2028.' '{privEn} m² of private area, with open-plan living, dining and kitchen leading to the balcony. Two parking spaces and completion in September 2028.') $v
        $ambRow = @{ dt = $dAmb; dd = P '2 suítes e living, jantar e cozinha integrados, com sacada' '2 suites y living, comedor y cocina integrados, con balcón' '2 suites and open-plan living, dining and kitchen, with balcony' }
        $u.planta = @{ src = "$($fA)2s-planta-final01.jpg"; w = 1600; h = 1973; note = P 'Planta humanizada das unidades de final 01, com mobiliário ilustrativo.' 'Plano amueblado de las unidades de final 01, con mobiliario ilustrativo.' 'Furnished floor plan of the 01-line units. Furniture is illustrative.' }
      } else {
        $u.h1em  = P 'duas suítes e living de 31&nbsp;m².' 'dos suites y living de 31&nbsp;m².' 'two suites and a 31&nbsp;m² living room.'
        $u.texto = Fill (P '{priv} m² privativos no {n}º andar, com duas suítes e lavabo. O living de 31,75 m² se abre para a sacada. Duas vagas de garagem e entrega em setembro de 2028.' '{priv} m² privados en el piso {n}, con dos suites y toilette. El living de 31,75 m² se abre al balcón. Dos cocheras y entrega en septiembre de 2028.' '{privEn} m² of private area on the {nth} floor, with two suites and a guest washroom. The 31.75 m² living room opens onto the balcony. Two parking spaces and completion in September 2028.') $v
        $u.hero = @{ src = "$($fA)dentro/306/sala.jpg"; w = 1800; h = 1128; pos = '42% 50%'; alt = P 'Sala do apartamento 306, imagem ilustrativa' 'Living del departamento 306, imagen ilustrativa' 'Living room of apartment 306, illustrative image'; cap = P 'Sala do 306, imagem ilustrativa' 'Living del 306, imagen ilustrativa' 'Living room of 306, illustrative image' }
        if ($ligada) { $u.dentro = @{ id = '306'; h2 = P 'O 306 por dentro.' 'El 306 por dentro.' 'Inside 306.' } }
        $movRow = @{ dt = P 'Móveis e decoração' 'Muebles y decoración' 'Furniture and decor'; dd = P 'Ilustrativos, não inclusos no valor do apartamento. A mobília pode ser contratada, com valor à parte, a definir, para receber as chaves do apartamento já mobiliado' 'Ilustrativos, no incluidos en el valor del departamento. El mobiliario se puede contratar, con un valor aparte, a definir, para recibir las llaves del departamento ya amueblado' 'Illustrative, not included in the price of the apartment. The furniture can be ordered at a separate price, to be agreed, so you receive the keys to an apartment that is already furnished' }
        $ambRow = @{ dt = $dAmb; dd = P '2 suítes, lavabo e living de 31,75 m² com sacada' '2 suites, toilette y living de 31,75 m² con balcón' '2 suites, guest washroom and a 31.75 m² living room with balcony' }
        $u.planta = @{ src = "$($fA)2s-planta-final06.jpg"; w = 1286; h = 1262; note = P 'Planta da unidade 306, ilustrativa.' 'Plano de la unidad 306, ilustrativo.' 'Floor plan of unit 306, illustrative.' }
      }
      $u.ficha = @{ h2 = Fill (P 'Apartamento {un}.' 'Departamento {un}.' 'Apartment {un}.') $v; rows = @($andar2, $ambRow) + $(if ($a.t -eq '2s06') { @($movRow) } else { @() }) + $araFichaFim }
      $u.amb = & $araAmb
    }
    'deco' {   # 302 decorado: à venda desde 02/01/2027, entregue mobiliado e decorado, aberto para visita. Sem metragem, que ainda precisa ser confirmada
      $u.slug = 'apartamento-302-reserva-araucaria'; $u.beds = 1; $u.deco = $true
      $u.nome  = P 'o apartamento 302 decorado do Reserva Araucária' 'el departamento 302 decorado del Reserva Araucária' 'the 302 show apartment at Reserva Araucária'
      $u.crumb = P 'Apartamento 302' 'Departamento 302' 'Apartment 302'
      $u.title = P 'Apartamento 302 decorado, de 1 dormitório, no Canto Grande, Bombinhas | Reserva Araucária' 'Departamento 302 decorado, de 1 dormitorio, en Canto Grande, Bombinhas | Reserva Araucária' 'Apartment 302, the 1-bedroom show apartment in Canto Grande, Bombinhas | Reserva Araucária'
      $u.desc  = P 'Veja por dentro o apartamento 302, o decorado de 1 dormitório do Reserva Araucária, com interiores da VOO Arquitetura, no Canto Grande, Bombinhas, SC. À venda, entregue mobiliado e decorado. Visitas com hora marcada.' 'Mira por dentro el departamento 302, el decorado de 1 dormitorio del Reserva Araucária, con interiores de VOO Arquitetura, en Canto Grande, Bombinhas, Brasil. En venta, se entrega amueblado y decorado. Visitas con cita previa.' 'See inside apartment 302, the 1-bedroom show apartment at Reserva Araucária, with interiors by VOO Arquitetura, in Canto Grande, Bombinhas, Brazil. For sale, delivered furnished and decorated. Visits by appointment.'
      $u.ogt   = P 'Apartamento 302 decorado | Reserva Araucária' 'Departamento 302 decorado | Reserva Araucária' '302 show apartment | Reserva Araucária'
      $u.ogd   = P 'O decorado de 1 dormitório no Canto Grande, a 3 minutos a pé da praia, em Bombinhas, SC.' 'El decorado de 1 dormitorio en Canto Grande, a 3 minutos a pie de la playa, en Bombinhas, Brasil.' 'The 1-bedroom show apartment in Canto Grande, a 3-minute walk from the beach, in Bombinhas, Brazil.'
      $u.h1    = P 'Apartamento 302,' 'Departamento 302,' 'Apartment 302,'
      $u.h1em  = P 'o decorado do Araucária.' 'el decorado del Araucária.' 'the Araucária show apartment.'
      $u.texto = P 'Um apartamento de 1 dormitório entregue mobiliado e decorado, com interiores da VOO Arquitetura. Ele está aberto para visitas, com hora marcada, e você vê de perto o acabamento e o tamanho de cada ambiente.' 'Un departamento de 1 dormitorio que se entrega amueblado y decorado, con interiores de VOO Arquitetura. Está abierto para visitas, con cita previa, y ves de cerca las terminaciones y el tamaño de cada ambiente.' 'A 1-bedroom apartment delivered furnished and decorated, with interiors by VOO Arquitetura. It is open for visits, by appointment, so you can see the finishes and the size of each room up close.'
      $u.specs = @(@{ v = '1'; l = P 'dormitório' 'dormitorio' 'bedroom' }, @{ v = P '3º' '3.º' '3rd'; l = P 'andar' 'piso' 'floor' }, 'praia')
      $u.hero  = @{ src = "$($fA)dentro/302/sala.jpg"; w = 1800; h = 1010; pos = '45% 50%'; alt = P 'Sala do apartamento 302 decorado, imagem ilustrativa' 'Living del departamento 302 decorado, imagen ilustrativa' 'Living room of the 302 show apartment, illustrative image'; cap = P 'Sala do 302, imagem ilustrativa' 'Living del 302, imagen ilustrativa' 'Living room of 302, illustrative image' }
      if ($ligada) { $u.dentro = @{ id = '302'; h2 = P 'O decorado por dentro.' 'El decorado por dentro.' 'Inside the show apartment.' } }
      $u.ficha = @{ h2 = P 'Apartamento 302.' 'Departamento 302.' 'Apartment 302.'; rows = @(@{ dt = $UI.dAndar; dd = P '3º andar' '3' '3rd floor' }, @{ dt = P 'Ambientes' 'Ambientes' 'Rooms'; dd = P '1 dormitório, sala com jantar e cozinha integrados, banheiro e varanda' '1 dormitorio, living con comedor y cocina integrados, baño y balcón' '1 bedroom, open-plan living, dining and kitchen, bathroom and balcony' }, @{ dt = P 'Móveis e decoração' 'Muebles y decoración' 'Furniture and decor'; dd = P 'Inclusos. O apartamento é entregue mobiliado e decorado' 'Incluidos. El departamento se entrega amueblado y decorado' 'Included. The apartment is delivered furnished and decorated' }, @{ dt = P 'Visitas' 'Visitas' 'Visits'; dd = P 'Abertas, com hora marcada' 'Abiertas, con cita previa' 'Open, by appointment' }) + $araFichaFim }
      $u.amb = & $araAmb
    }
    'flat' {
      $u.slug = "flat-$un-reserva-araucaria"; $u.beds = 1
      $u.nome  = Fill (P 'o apartamento {un} do Reserva Araucária' 'el departamento {un} del Reserva Araucária' 'apartment {un} at Reserva Araucária') $v
      $u.crumb = Fill (P 'Apartamento {un}' 'Departamento {un}' 'Apartment {un}') $v
      $u.title = Fill (P 'Apartamento {un} de 1 dormitório, a 3 minutos da praia no Canto Grande, Bombinhas | Reserva Araucária' 'Departamento {un} de 1 dormitorio, a 3 minutos de la playa en Canto Grande, Bombinhas | Reserva Araucária' 'Apartment {un} with 1 bedroom, a 3-minute walk from the beach in Canto Grande, Bombinhas | Reserva Araucária') $v
      $u.desc  = Fill (P 'Apartamento de 1 dormitório com {priv} m² privativos e 1 vaga, no {n}º andar do Reserva Araucária, a 3 minutos a pé da praia no Canto Grande, Bombinhas, SC. Rooftop com piscina climatizada. Entrega em setembro de 2028.' 'Departamento de 1 dormitorio con {priv} m² privados y 1 cochera, en el piso {n} del Reserva Araucária, a 3 minutos a pie de la playa en Canto Grande, Bombinhas, Brasil. Rooftop con piscina climatizada. Entrega en septiembre de 2028.' 'One-bedroom apartment with {privEn} m² of private area and 1 parking space, on the {nth} floor of Reserva Araucária, a 3-minute walk from the beach in Canto Grande, Bombinhas, Brazil. Rooftop with heated pool. Completion in September 2028.') $v
      $u.ogt   = Fill (P 'Apartamento {un} | Reserva Araucária' 'Departamento {un} | Reserva Araucária' 'Apartment {un} | Reserva Araucária') $v
      $u.ogd   = P 'Apartamento de 1 dormitório no Canto Grande, a 3 minutos a pé da praia, em Bombinhas, SC.' 'Departamento de 1 dormitorio en Canto Grande, a 3 minutos a pie de la playa, en Bombinhas, Brasil.' 'One-bedroom apartment in Canto Grande, a 3-minute walk from the beach, in Bombinhas, Brazil.'
      $u.h1    = Fill (P 'Apartamento {un},' 'Departamento {un},' 'Apartment {un},') $v
      $u.h1em  = P 'a três minutos da praia.' 'a tres minutos de la playa.' 'three minutes from the beach.'
      $u.texto = Fill (P '1 dormitório, com living e cozinha integrados em {priv} m² privativos, no {n}º andar. Uma vaga de garagem e entrega em setembro de 2028.' '1 dormitorio, con living y cocina integrados en {priv} m² privados, en el piso {n}. Una cochera y entrega en septiembre de 2028.' '1 bedroom, with open-plan living area and kitchen, in {privEn} m² of private area, on the {nth} floor. One parking space and completion in September 2028.') $v
      $u.specs = @('priv','vagas','praia')
      $u.hero  = @{ src = "$($fA)flat-living.jpg"; w = 1600; h = 1216; pos = '50% 50%'; alt = P 'Living do apartamento de 1 dormitório, perspectiva ilustrativa' 'Living del departamento de 1 dormitorio, perspectiva ilustrativa' 'Living area of the one-bedroom apartment, illustrative rendering'; cap = P 'Living, perspectiva ilustrativa' 'Living, perspectiva ilustrativa' 'Living area, illustrative rendering' }
      # ligada, a capa é a sala em 3D do próprio apartamento. O 309 e o 409 são o espelho do 308: a mesma foto, virada na tela
      if ($ligada) { $u.hero = & $heroSala '308' '14% 50%' (@('309','409') -contains $un) $v }
      $u.planta = @{ src = "$($fA)flat-planta$(if ($un -like '*8') { '-final08' }).jpg"; w = 1600; h = 770; note = P 'Planta humanizada do apartamento de 1 dormitório, com mobiliário ilustrativo.' 'Plano amueblado del departamento de 1 dormitorio, con mobiliario ilustrativo.' 'Furnished floor plan of the one-bedroom apartment. Furniture is illustrative.' }
      $u.ficha = @{ h2 = Fill (P 'Apartamento {un}.' 'Departamento {un}.' 'Apartment {un}.') $v; rows = @(@{ dt = $UI.dAndar; dd = Fill (P '{n}º andar' '{n}' '{nth} floor') $v }, @{ dt = P 'Ambientes' 'Ambientes' 'Rooms'; dd = P '1 dormitório, com living e cozinha integrados' '1 dormitorio, con living y cocina integrados' '1 bedroom, open-plan living area and kitchen' }) + $araFichaFim }
      $u.amb = & $araAmb
    }
    { $_ -like 'cob*' } {
      $u.slug = "cobertura-$un-reserva-araucaria"
      $u.nome  = Fill (P 'a cobertura {un} do Reserva Araucária' 'el penthouse {un} del Reserva Araucária' 'penthouse {un} at Reserva Araucária') $v
      $u.crumb = Fill (P 'Cobertura {un}' 'Penthouse {un}' 'Penthouse {un}') $v
      $u.ogt   = Fill (P 'Cobertura {un} | Reserva Araucária' 'Penthouse {un} | Reserva Araucária' 'Penthouse {un} | Reserva Araucária') $v
      $u.ogd   = P 'Cobertura com terraço e spa privativo no Canto Grande, a 3 minutos a pé da praia, em Bombinhas, SC.' 'Penthouse con terraza y spa privado en Canto Grande, a 3 minutos a pie de la playa, en Bombinhas, Brasil.' 'Penthouse with terrace and private spa in Canto Grande, a 3-minute walk from the beach, in Bombinhas, Brazil.'
      $u.h1    = Fill (P 'Cobertura {un},' 'Penthouse {un},' 'Penthouse {un},') $v
      $u.hero  = @{ src = "$($fA)cob-living.jpg"; w = 1599; h = 1332; pos = '50% 50%'; alt = P 'Living da cobertura, perspectiva ilustrativa' 'Living del penthouse, perspectiva ilustrativa' 'Penthouse living room, illustrative rendering'; cap = P 'Living, perspectiva ilustrativa' 'Living, perspectiva ilustrativa' 'Living room, illustrative rendering' }
      # ligada, a capa passa a ser o terraço da própria cobertura. O spa vai com a cobertura: a legenda não promete
      if ($ligada) {
        $u.hero = @{ src = "$($fA)dentro/$un/spa.jpg"; w = 1800; h = $(if ($un -eq '603') { 1188 } else { 1125 }); pos = $(if ($un -eq '603') { '12% 50%' } else { '72% 50%' }); alt = Fill (P 'Terraço da cobertura {un}, com spa privativo, imagem ilustrativa' 'Terraza del penthouse {un}, con spa privado, imagen ilustrativa' 'Terrace of penthouse {un}, with a private spa, illustrative image') $v; cap = Fill (P 'Terraço da {un}, imagem ilustrativa' 'Terraza del {un}, imagen ilustrativa' 'Terrace of {un}, illustrative image') $v }
      }
      $andarRow = @{ dt = $UI.dAndar; dd = P '6º andar, o do rooftop' '6.º piso, el del rooftop' '6th floor, with the rooftop' }
      if ($a.t -eq 'cob601') {
        $u.beds = 2
        $u.title = P 'Cobertura 601 com terraço e spa privativo no Canto Grande, Bombinhas | Reserva Araucária' 'Penthouse 601 con terraza y spa privado en Canto Grande, Bombinhas | Reserva Araucária' 'Penthouse 601 with terrace and private spa in Canto Grande, Bombinhas | Reserva Araucária'
        $u.desc  = P 'Cobertura com 2 suítes, 107,89 m² privativos, 2 vagas e terraço de 33 m² com spa privativo, no andar do rooftop do Reserva Araucária, no Canto Grande, Bombinhas, SC. Entrega em setembro de 2028.' 'Penthouse con 2 suites, 107,89 m² privados, 2 cocheras y terraza de 33 m² con spa privado, en el piso del rooftop del Reserva Araucária, en Canto Grande, Bombinhas, Brasil. Entrega en septiembre de 2028.' 'Penthouse with 2 suites, 107.89 m² of private area, 2 parking spaces and a 33 m² terrace with a private spa, on the rooftop floor of Reserva Araucária in Canto Grande, Bombinhas, Brazil. Completion in September 2028.'
        $u.h1em  = P 'terraço de 33&nbsp;m² com spa privativo.' 'terraza de 33&nbsp;m² con spa privado.' 'a 33&nbsp;m² terrace with a private spa.'
        $u.texto = P 'Duas suítes e lavabo em 107,89 m² privativos, no andar do rooftop. O living de 29 m² se abre para o terraço. Duas vagas de garagem e entrega em setembro de 2028.' 'Dos suites y toilette en 107,89 m² privados, en el piso del rooftop. El living de 29 m² se abre a la terraza. Dos cocheras y entrega en septiembre de 2028.' 'Two suites and a guest washroom in 107.89 m² of private area, on the rooftop floor. The 29 m² living room opens onto the terrace. Two parking spaces and completion in September 2028.'
        $u.specs = @('priv', @{ v = '2'; l = $UI.lSuites }, 'vagas', 'praia')
        $u.planta = @{ src = "$($fA)cob-601.jpg"; w = 1146; h = 1152; note = P 'Planta da cobertura 601, ilustrativa.' 'Plano del penthouse 601, ilustrativo.' 'Floor plan of penthouse 601, illustrative.' }
        $u.ficha = @{ h2 = P 'Cobertura 601.' 'Penthouse 601.' 'Penthouse 601.'; rows = @($andarRow, @{ dt = $UI.dSuites; dd = '2'; fix = $true }, @{ dt = P 'Terraço' 'Terraza' 'Terrace'; dd = P '33,35 m², com spa privativo' '33,35 m², con spa privado' '33.35 m², with a private spa' }) + $araFichaFim }
      } else {
        $u.beds = 2
        $u.title = P 'Cobertura 603 com terraço e spa privativo no Canto Grande, Bombinhas | Reserva Araucária' 'Penthouse 603 con terraza y spa privado en Canto Grande, Bombinhas | Reserva Araucária' 'Penthouse 603 with terrace and private spa in Canto Grande, Bombinhas | Reserva Araucária'
        $u.desc  = P 'Cobertura com suíte e dormitório, 79,86 m² privativos, 2 vagas e terraço com spa privativo, no andar do rooftop do Reserva Araucária, no Canto Grande, Bombinhas, SC. Entrega em setembro de 2028.' 'Penthouse con suite y dormitorio, 79,86 m² privados, 2 cocheras y terraza con spa privado, en el piso del rooftop del Reserva Araucária, en Canto Grande, Bombinhas, Brasil. Entrega en septiembre de 2028.' 'Penthouse with a suite and a bedroom, 79.86 m² of private area, 2 parking spaces and a terrace with a private spa, on the rooftop floor of Reserva Araucária in Canto Grande, Bombinhas, Brazil. Completion in September 2028.'
        $u.h1em  = P 'terraço com spa privativo.' 'terraza con spa privado.' 'a terrace with a private spa.'
        $u.texto = P 'Uma suíte e um dormitório em 79,86 m² privativos, no andar do rooftop. O living se abre para o terraço de 16,96 m². Duas vagas de garagem e entrega em setembro de 2028.' 'Una suite y un dormitorio en 79,86 m² privados, en el piso del rooftop. El living se abre a la terraza de 16,96 m². Dos cocheras y entrega en septiembre de 2028.' 'One suite and one bedroom in 79.86 m² of private area, on the rooftop floor. The living room opens onto a 16.96 m² terrace. Two parking spaces and completion in September 2028.'
        $u.specs = @('priv', @{ v = '1'; l = P 'suíte e 1 dormitório' 'suite y 1 dormitorio' 'suite and 1 bedroom' }, 'vagas', 'praia')
        $u.planta = @{ src = "$($fA)cob-603.jpg"; w = 932; h = 893; note = P 'Planta da cobertura 603, ilustrativa.' 'Plano del penthouse 603, ilustrativo.' 'Floor plan of penthouse 603, illustrative.' }
        $u.ficha = @{ h2 = P 'Cobertura 603.' 'Penthouse 603.' 'Penthouse 603.'; rows = @($andarRow, @{ dt = $UI.dSuites; dd = P '1, mais um dormitório' '1, más un dormitorio' '1, plus one bedroom' }, @{ dt = P 'Terraço' 'Terraza' 'Terrace'; dd = P '16,96 m², com spa privativo' '16,96 m², con spa privado' '16.96 m², with a private spa' }) + $araFichaFim }
      }
      $u.amb = & $araAmb
    }
  }
  # faixa de fotos, no modelo do DWV: living, planta humanizada, planta com medidas e o lazer do prédio (lista em js/dados.js).
  # A faixa leva todas as fotos: no celular passam uma a uma (01 / 10); no computador ficam as 8 primeiras, em 4 x 2 (css/unidade.css).
  # n é só o número inicial do botão; o js/unidade.js conta de novo pela lista de js/dados.js. A 306 não tem planta humanizada.
  $nF = switch ($a.t) { '2s06' { 18 } 'deco' { 14 } default { 10 } }
  if ($ligada -and $nDentro.ContainsKey($a.t)) { $nF += $nDentro[$a.t]; if ($a.t -like 'cob*') { $nF-- } }   # na cobertura sai o living de antes, que não é o dela
  $h2F = if ($ligada -and $a.t -like 'cob*') { P 'Do terraço ao rooftop.' 'De la terraza al rooftop.' 'From the terrace to the rooftop.' } else { P 'Do living ao rooftop.' 'Del living al rooftop.' 'From the living room to the rooftop.' }
  $u.strip = @{ h2 = $h2F; pick = ((0..($nF - 1)) -join ','); n = $nF }
  $UNIDADES += $u
}

# ---------------------------------------------------------------- montagem da página
$WA_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-3.9-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.1 1.4 1.8 1 .9 1.8 1.1 2 1.2.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.1z"/></svg>'

function Spec($s, $u) {
  if ($s -is [hashtable]) { return "<div><b>$(T $s.v)</b><span>$(T $s.l)</span></div>" }
  $B = $PREDIO[$u.emp]
  switch ($s) {
    'priv'   { return "<div><b data-u=`"priv`">$(Num $u.area)</b><span>$(T $UI.lPriv)</span></div>" }
    'suites' { return "<div><b data-u=`"suites`">$($u.beds)</b><span>$(T $UI.lSuites)</span></div>" }
    'vagas'  { $lv = if ([int]$u.vagas -eq 1) { $UI.lVaga } else { $UI.lVagas }; return "<div><b data-u=`"vagas`">$($u.vagas)</b><span>$(T $lv)</span></div>" }
    'praia'  { return "<div><b>$($B.praiaMin)</b><span>$(T $UI.lPraia)</span></div>" }
  }
}
function Row($r, $u) {
  $B = $PREDIO[$u.emp]
  if ($r -is [hashtable]) { return "<div><dt>$(T $r.dt)</dt><dd>$(T $r.dd)</dd></div>" }
  switch ($r) {
    'entrega' { return "<div><dt>$(T $UI.dEntrega)</dt><dd>$(T $B.entrega)</dd></div>" }
    'praia'   { return "<div><dt>$(T $B.praiaRow.dt)</dt><dd>$(T $B.praiaRow.dd)</dd></div>" }
    'end'     { return "<div><dt>$(T $UI.dEnd)</dt><dd>$($B.end)</dd></div>" }
  }
}

function Page($u) {
  $l = $global:L
  $B = $PREDIO[$u.emp]
  $nl = "`n"
  $url = $site + (FileOf $u.slug $l)
  $lang = @{ pt = 'pt-BR'; es = 'es'; en = 'en' }[$l]
  $force = if ($l -ne 'pt') { " data-lang-force=`"$l`"" } else { '' }
  $loc = @{ pt = 'pt_BR'; es = 'es_ES'; en = 'en_US' }[$l]
  $alts = @(
    "<link rel=`"alternate`" hreflang=`"pt-BR`" href=`"$site$(FileOf $u.slug 'pt')`">",
    "<link rel=`"alternate`" hreflang=`"es`" href=`"$site$(FileOf $u.slug 'es')`">",
    "<link rel=`"alternate`" hreflang=`"en`" href=`"$site$(FileOf $u.slug 'en')`">",
    "<link rel=`"alternate`" hreflang=`"x-default`" href=`"$site$(FileOf $u.slug 'pt')`">"
  ) -join $nl
  $css = ($B.css | ForEach-Object { "<link rel=`"stylesheet`" href=`"$_`">" }) -join $nl
  # troca de página suave: a adesão vai no próprio HTML, porque o Chrome decide a transição antes de o site.css terminar de chegar
  $css += $nl + '<style>/* troca de página suave: a adesão fica aqui no HTML, porque o Chrome decide a transição antes de o site.css terminar de chegar (o efeito em si está em css/site.css) */@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>'
  # agendar a visita vem primeiro; valor e condições ficam como segundo botão, em linha. Unidade vendida segue sem o pedido de valor (o css/unidade.css esconde o .btn-copper, que agora é a visita)
  $css += $nl + '<style>.u-vendida .u-acoes .u-visita{display:inline-flex}.u-vendida .u-valor{display:none}</style>'
  # no celular a ordem da abertura (foto, nome, medidas, botão) e a altura da foto ficam em css/unidade.css, que lê o height da <img>:
  # foto de capa nova com menos de 1332 px de altura pede uma linha lá, para não ampliar além do arquivo
  # na 302 do Reserva Mariscal, que é o decorado, o convite é para conhecer a própria cobertura
  if ($u.deco) { $css += $nl + '<style>.u-vendida .u-fim{display:block}.u-vendida .u-fim-acoes .u-visita{display:inline-flex}</style>' }
  $fimNota = if ($u.deco) { P 'Visitas com hora marcada, de segunda a sábado, das 9h às 18h.' 'Visitas con cita previa, de lunes a sábado, de 9 a 18 h.' 'Visits by appointment, Monday to Saturday, 9 am to 6 pm.' } else { $UI.nota }
  $visitaTxt = if ($u.emp -eq 'mariscal' -and $u.un -eq '302') { $UI.visita302 } else { $UI.visita }
  $pgEmp = Pg $B.page

  # dados para o Google (sem preço)
  $imgs = @($u.hero.src) + @($u.amb.items | ForEach-Object { $_.src })
  $imgJ = ($imgs | ForEach-Object { "`"$site$($_ -replace '[?#].*$','')`"" }) -join ','
  $bedJ = if ($u.beds) { ",`"numberOfBedrooms`":$($u.beds)" } else { '' }
  $areaJ = if ($u.deco) { '' } else { ",`"floorSize`":{`"@type`":`"QuantitativeValue`",`"value`":$(([double]$u.area).ToString([Globalization.CultureInfo]::InvariantCulture)),`"unitCode`":`"MTK`"}" }
  $avail = if ($u.st -eq 'vendido') { 'SoldOut' } else { $B.avail }
  $ld = "{`"@context`":`"https://schema.org`",`"@graph`":[" + $nl +
    "{`"@type`":`"BreadcrumbList`",`"itemListElement`":[{`"@type`":`"ListItem`",`"position`":1,`"name`":`"$(J (T $UI.home))`",`"item`":`"$site$(if ($l -eq 'pt') { '' } else { Pg 'index' })`"},{`"@type`":`"ListItem`",`"position`":2,`"name`":`"$($B.nome)`",`"item`":`"$site$pgEmp`"},{`"@type`":`"ListItem`",`"position`":3,`"name`":`"$(J (T $u.crumb))`",`"item`":`"$url`"}]}," + $nl +
    "{`"@type`":`"RealEstateListing`",`"name`":`"$(J ((T $u.title) -replace ' \|.*$',''))`",`"url`":`"$url`",`"inLanguage`":`"$lang`",`"description`":`"$(J (T $u.desc))`",`"image`":[$imgJ]," + $nl +
    "`"about`":{`"@type`":`"Apartment`",`"name`":`"$(J (T $u.crumb))`"$areaJ$bedJ,`"containedInPlace`":$($B.ld)}," + $nl +
    "`"offers`":{`"@type`":`"Offer`",`"availability`":`"https://schema.org/$avail`",`"seller`":{`"@type`":`"Organization`",`"name`":`"Reserva Mariscal Empreendimentos`",`"url`":`"$site`"}}}" + $nl + "]}"

  $specs = ($u.specs | ForEach-Object { Spec $_ $u }) -join $nl
  $amb = ($u.amb.items | ForEach-Object {
    # a foto vai dentro de .ph-in: é a moldura em que ela anda com a rolagem e abre em cortina (css/site.css), sem cobrir a legenda
    "      <figure class=`"amb $($_.cls) rv`"><span class=`"ph-in`"><img loading=`"lazy`" decoding=`"async`" src=`"$($_.src)`" alt=`"$(A (T $_.alt))`" width=`"$($_.w)`" height=`"$($_.h)`"></span><figcaption><small>$(T $_.sm)</small><b>$(T $_.b)</b><p>$(T $_.p)</p></figcaption></figure>"
  }) -join $nl
  $ey = if ($u.emp -eq 'araucaria') { T $UI.eyProj } else { T $UI.eyAmb }
  $rows = ($u.ficha.rows | ForEach-Object { Row $_ $u }) -join $nl
  # linhas que vêm do espelho
  $dataRows = @("<div><dt>$(T $UI.dPriv)</dt><dd><span data-u=`"priv`">$(Num $u.area)</span> m²</dd></div>", "<div><dt>$(T $UI.dTotal)</dt><dd><span data-u=`"total`">$(Num $u.total)</span> m²</dd></div>")
  if ($u.deco) { $dataRows = @() }
  $temSuites = ($u.specs | Where-Object { $_ -eq 'suites' }).Count -gt 0
  if ($temSuites) { $dataRows += "<div><dt>$(T $UI.dSuites)</dt><dd data-u=`"suites`">$($u.beds)</dd></div>" }
  if (($u.specs | Where-Object { $_ -eq 'vagas' }).Count -gt 0) { $dataRows += "<div><dt>$(T $UI.dVagas)</dt><dd data-u=`"vagas`">$($u.vagas)</dd></div>" }
  $compra = ($COMPRA[$u.emp] | ForEach-Object { "        <div><b>$(T $_.b)</b><p>$(T $_.p)</p></div>" }) -join $nl
  $compraT = if ($u.compraT) { "      <p class=`"eyebrow u-compra-t`">$(T $u.compraT)</p>$nl" } else { '' }

  # quem assina: no Araucária, três nomes logo abaixo do título; no Mariscal, a frase de sempre
  $assina = if ($u.quem) {
    $q = ($u.quem | ForEach-Object { "        <div><dt>$(T $_.dt)</dt><dd>$(T $_.dd)</dd></div>" }) -join $nl
    "<dl class=`"u-quem`">$nl$q$nl      </dl>"
  } else { "<p class=`"u-assina`">$(T $u.assina)</p>" }

  # o prédio (Araucária): rooftop, salão gourmet, minimercado e box de praia
  $predio = ''
  if ($u.predio) {
    $pi = ($u.predio.items | ForEach-Object { "        <div><b>$(T $_.b)</b><p>$(T $_.p)</p></div>" }) -join $nl
    $predio = @"
<section class="u-predio" id="predio">
  <div class="wrap">
    <div class="rv"><p class="eyebrow">$(T $u.predio.ey)</p><h2>$(T $u.predio.h2)</h2><p class="u-predio-lead">$(T $u.predio.lead)</p></div>
    <div class="u-predio-l rv">
$pi
    </div>
  </div>
</section>

"@
  }

  $menuD = if ($u.dentro) { "<a href=`"#uDentro`">$(T $UI.eyDentro)</a>$nl      " } else { '' }
  $menu1 = if ($u.planta) { "<a href=`"#planta`">$(T $UI.mPlanta)</a>" } else { "<a href=`"#ambientes`">$(T $UI.mFotos)</a>" }

  $strip = ''
  if ($u.strip) {
    $strip = @"
<section class="u-todas" id="fotos">
  <div class="wrap">
    <div class="u-todas-h rv">
      <div><p class="eyebrow">$(T $UI.eyFotos)</p><h2>$(T $u.strip.h2)</h2></div>
      <button class="btn btn-line" type="button" data-todas>$((T $UI.verTodas).Replace('{n}', $u.strip.n))</button>
    </div>
    <div class="u-strip rv" id="uStrip" data-pick="$($u.strip.pick)"></div>
  </div>
</section>
"@
  }
  # visão por dentro, a mesma da maquete (js/unidade.js abre quando a pessoa chega perto)
  $dentro = ''
  if ($u.dentro) {
    $dentro = @"
<section class="u-dt" id="uDentro" data-dentro="$($u.dentro.id)">
  <div class="wrap">
    <div class="ens-head rv">
      <div><p class="eyebrow">$(T $UI.eyDentro)</p><h2>$(T $u.dentro.h2)</h2></div>
      <p class="lead">$(T $(if ($u.dentro.lead) { $u.dentro.lead } else { $UI.dentroLead }))</p>
    </div>
    <div class="u-dt-p"><p class="u-dt-av" hidden></p></div>
    <div class="u-dt-f"></div>
  </div>
</section>

"@
  }
  $planta = ''
  if ($u.planta) {
    $ph2 = @{ pt = "A planta $(if ($u.slug -like '*araucaria' -and $u.slug -notlike 'cobertura*') { 'do' } else { 'da' }) $($u.un)."; es = "El plano $(if ($u.slug -like '*araucaria') { 'del' } else { 'de la' }) $($u.un)."; en = "The floor plan of $($u.un)." }[$l]
    $planta = @"
<section class="u-planta" id="planta">
  <div class="wrap">
    <div class="u-todas-h rv"><div><p class="eyebrow">$(T $UI.eyPlanta)</p><h2>$ph2</h2></div></div>
    <figure class="u-pl rv"><img src="$($u.planta.src)" alt="$(A (T $u.planta.note))" width="$($u.planta.w)" height="$($u.planta.h)" loading="lazy" decoding="async"><figcaption>$(T $u.planta.note)</figcaption></figure>
  </div>
</section>
"@
  }
  $lugarBloco = & $B.lugarBloco

  return @"
<!DOCTYPE html>
<html lang="$lang"$force>
<head>
<meta charset="utf-8">
<meta name="robots" content="index, follow">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests; object-src 'none'; base-uri 'self'; form-action 'self'">
<script>if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display="none"}}</script>
<title>$(T $u.title)</title>
<meta name="description" content="$(A (T $u.desc))">
<meta name="geo.region" content="BR-SC">
<meta name="geo.placename" content="Bombinhas">
<link rel="canonical" href="$url">
$alts
<script src="js/idioma.js?v=5"></script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Reserva Mariscal Empreendimentos">
<meta property="og:locale" content="$loc">
<meta property="og:url" content="$url">
<meta property="og:title" content="$(A (T $u.ogt))">
<meta property="og:description" content="$(A (T $u.ogd))">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">
$ld
</script>
<link rel="icon" href="img/logo-rm.png">
<link rel="apple-touch-icon" href="/img/icone-180.png"><link rel="manifest" href="/site.webmanifest"><meta name="apple-mobile-web-app-title" content="Reserva Mariscal">
$($B.head)
<link rel="preload" as="image" href="$($u.hero.src -replace '#.*$','')">
$css
</head>
<body$(if ($u.st -eq 'vendido') { ' class="u-vendida"' }) data-emp="$($u.emp)" data-un="$($u.un)" data-nome="$(A (T $u.nome))">

<header class="solid">
  <div class="wrap nav">
    <a href="$(Pg 'index')" class="brand"><img src="img/logo-rm.png" alt="Reserva Mariscal"><span>Reserva Mariscal<small>Empreendimentos</small></span></a>
    <nav class="menu">
      $menuD$menu1
      <a href="#ficha">$(T $UI.mFicha)</a>
      <a href="#video">$(T $UI.mVideo)</a>
      <a href="$pgEmp">$($B.nome)</a>
    </nav>
    <div class="tools"><button class="btn btn-copper" data-wa="$(A (T $UI.waInfo))">$(T $UI.fale)</button></div>
  </div>
</header>

<main>
<section class="u-abre" id="top">
  <div class="wrap">
    <div class="u-txt">
      <a class="u-back" href="$pgEmp#espelho"><span aria-hidden="true">&larr;</span> $(T $UI.voltaEsp)</a>
      <p class="u-crumb"><a href="$(Pg 'index')">$(T $UI.home)</a> · <a href="$pgEmp#espelho">$($B.nome)</a> · $(T $u.crumb)</p>
      <p class="u-lugar">$(T $B.lugar)</p>
      <h1>$(T $u.h1) <em>$(T $u.h1em)</em></h1>
      $assina
      <p class="u-texto">$(T $u.texto)</p>
      <span class="u-st $($u.st)" id="uSt">$(T $u.stTxt)</span>
      <div class="u-specs">
$specs
      </div>
      <div class="u-acoes">
        <button class="btn btn-copper u-visita" data-wa="$(A (T $UI.waVisita))">$(T $visitaTxt)</button>
        <button class="btn btn-line u-valor" data-wa="$(A (T $UI.waValor))">$(T $UI.valor)</button>
      </div>
      <div class="u-mais"><button type="button" data-wa="$(A (T $UI.waVcall))">$(T $UI.vcall)</button></div>
      <p class="u-nota" id="uNota">$(if ($u.st -eq 'vendido') { @{ pt = "Esta unidade já foi vendida. As unidades disponíveis do Reserva Araucária estão logo abaixo."; es = "Esta unidad ya fue vendida. Las unidades disponibles del Reserva Araucária están abajo."; en = "This unit has been sold. The available units at Reserva Araucária are listed below." }[$l] } else { T $UI.nota })</p>
    </div>
    <figure class="u-foto">$(if ($u.hero.vira) { '<span class="u-vira">' })<img src="$($u.hero.src)" alt="$(A (T $u.hero.alt))" width="$($u.hero.w)" height="$($u.hero.h)" style="object-position:$($u.hero.pos)" fetchpriority="high" decoding="async">$(if ($u.hero.vira) { '</span>' })<figcaption>$(T $u.hero.cap)</figcaption></figure>
  </div>
</section>

$dentro$predio<section class="gal u-amb" id="ambientes">
  <div class="wrap">
    <div class="ens-head rv">
      <div><p class="eyebrow">$ey</p><h2>$(T $u.amb.h2)</h2></div>
      <p class="lead">$(T $u.amb.lead)</p>
    </div>
    <div class="ens">
$amb
    </div>
  </div>
</section>

$strip$(if ($strip -and $planta) { $nl })$planta
<section class="u-ficha" id="ficha">
  <div class="wrap">
    <div class="rv"><p class="eyebrow">$(T $UI.eyFicha)</p><h2>$(T $u.ficha.h2)</h2></div>
    <div class="rv">
      <dl class="u-dl">
$($dataRows -join $nl)
$rows
      </dl>
$compraT      <div class="u-compra">
$compra
      </div>
    </div>
  </div>
</section>

<section class="u-video" id="video">
  <div class="wrap">
    <div class="rv"><p class="eyebrow">$(T $UI.eyVideo)</p><h2>$(T $u.video.h2)</h2><p>$(T $u.video.p)</p></div>
    <button class="u-play rv" id="uPlay" type="button" data-file="$($u.video.file)" data-poster="$($u.video.poster)" data-t="$(A (T $u.video.t))" style="background-image:url($($u.video.cover))" aria-label="$(T $UI.verVideo): $(A (T $u.video.t))"><i></i></button>
  </div>
</section>

$lugarBloco

<section class="u-outras" id="outras">
  <div class="wrap">
    <p class="eyebrow rv">$($B.nome)</p>
    <h2 class="rv">$(T $UI.h2Outras)</h2>
    <div class="u-cards rv" id="uCards"></div>
    <a class="btn btn-line" href="$pgEmp">$(T $B.conhecer)</a>
  </div>
</section>

<section class="u-fim">
  <div class="wrap">
    $($B.simb)
    <h2>$(T $u.fim)</h2>
    <p>$(T $fimNota)</p>
    <div class="u-fim-acoes"><button class="btn btn-copper u-visita" data-wa="$(A (T $UI.waVisita))">$(T $visitaTxt)</button><button class="btn btn-line u-valor" data-wa="$(A (T $UI.waValor))">$(T $UI.valor)</button></div>
  </div>
</section>

</main>
<footer></footer>
<script src="js/rodape.js?v=25" defer></script>

<button class="wa-fab" data-wa="$(A (T $UI.waInfo))"><span>$(T $UI.fale)</span><i>$WA_SVG</i></button>
<div class="lightbox" id="lb"><img alt=""></div>
<div class="modal" id="waModal" role="dialog" aria-modal="true">
  <div class="sheet">
    <button class="x" data-close aria-label="$(T $UI.fechar)">×</button>
    <p class="eyebrow">$(T $UI.mEy)</p>
    <h3>$(T $UI.mH)</h3>
    <div class="choice" id="stepA">
      <button data-ans="yes"><b>$(T $UI.mYesB)</b><span>$(T $UI.mYesS)</span></button>
      <button data-ans="no"><b>$(T $UI.mNoB)</b><span>$(T $UI.mNoS)</span></button>
    </div>
    <div id="stepB" class="hidden">
      <label for="brokerName">$(T $UI.mLab)</label>
      <input id="brokerName" placeholder="$(A (T $UI.mPh))">
      <button class="btn btn-copper" id="sendB">$(T $UI.mOpen)</button>
    </div>
  </div>
</div>

<script src="js/corretor-mes.js"></script>
<script src="js/dados.js?v=62"></script>
<script src="js/videos.js?v=16"></script>
<script src="js/unidade.js?v=14"></script>
<script src="js/menu.js?v=30"></script>
<script src="js/acessibilidade.js?v=10" defer></script>
<script src="js/i18n-emp.js?v=51"></script>
<script src="js/medicao.js?v=13" defer></script>
</body>
</html>
"@
}

# ---------------------------------------------------------------- gravação
$changed = @()
foreach ($u in $UNIDADES) {
  foreach ($l in $LANGS) {
    $global:L = $l
    $html = (Page $u) -replace "`r`n", "`n"
    $html = [regex]::Replace($html, "\n{3,}", "`n`n")
    $dest = Join-Path $root (FileOf $u.slug $l)
    $old = if (Test-Path $dest) { [IO.File]::ReadAllText($dest, $enc) } else { '' }
    if ($html -ne $old) { [IO.File]::WriteAllText($dest, $html, $enc); $changed += (FileOf $u.slug $l) }
  }
}

# fotos que a página da unidade mostra além das de js/dados.js (a da abertura e as dos ambientes), para o painel
# do espelho (js/empreendimento.js) contar e abrir a mesma galeria da página: "67 fotos" nos dois lugares
$global:L = 'pt'
$fj = New-Object System.Collections.Generic.List[string]
$ftr = [ordered]@{}
foreach ($emp in @('mariscal','araucaria')) {
  $its = @($UNIDADES | Where-Object { $_.emp -eq $emp } | ForEach-Object {
    $uu = $_
    $caps = @($uu.hero.cap) + @($uu.amb.items | ForEach-Object { $_.b })
    foreach ($c in $caps) { if ($c -is [hashtable] -and -not $ftr.Contains($c.pt)) { $ftr[$c.pt] = "[`"$(J $c.es)`",`"$(J $c.en)`"]" } }
    $amb = (@($uu.amb.items) | ForEach-Object { "[`"$(J $_.src)`",`"$(J (T $_.b))`"]" }) -join ','
    "  `"$($uu.un)`":{`"abre`":[`"$(J $uu.hero.src)`",`"$(J (T $uu.hero.cap))`"],`"amb`":[$amb]}"
  })
  $fj.Add(" `"$emp`":{`n" + ($its -join ",`n") + "`n }")
}
$trj = ($ftr.Keys | ForEach-Object { " `"$(J $_)`":$($ftr[$_])" }) -join ",`n"
$fjs = "/* Gerado por ferramentas/gerar-unidades.ps1 (não editar à mão; rode o gerador de novo).`n" +
  "   Fotos que a página própria de cada unidade mostra além das de js/dados.js: a da abertura e as dos ambientes.`n" +
  "   O painel do espelho (js/empreendimento.js) soma estas às de js/dados.js, como a página da unidade (js/unidade.js).`n" +
  "   RM_FOTOS_PG_TR: as legendas destas fotos em espanhol e inglês, para a galeria do painel nas versões es e en. */`n" +
  "window.RM_FOTOS_PG={`n" + ($fj -join ",`n") + "`n};`n" +
  "window.RM_FOTOS_PG_TR={`n" + $trj + "`n};`n"
$fp = Join-Path $root 'js/fotos-unidades.js'
$fo = if (Test-Path $fp) { [IO.File]::ReadAllText($fp, $enc) } else { '' }
if ($fjs -ne $fo) { [IO.File]::WriteAllText($fp, $fjs, $enc); $changed += 'js/fotos-unidades.js' }

# a lista das unidades ligadas por dentro, copiada para js/dados.js (galeria de fotos)
$dp = Join-Path $root 'js/dados.js'
$do = [IO.File]::ReadAllText($dp, $enc)
$rl = [regex]'(?m)^const RM_ARA_DENTRO = \[[^\]]*\];'
if (-not $rl.IsMatch($do)) { throw 'Nao achei RM_ARA_DENTRO em js/dados.js' }
$dn = $rl.Replace($do, 'const RM_ARA_DENTRO = [' + (($LIGADAS | ForEach-Object { '"' + $_ + '"' }) -join ', ') + '];', 1)
if ($dn -ne $do) { [IO.File]::WriteAllText($dp, $dn, $enc); $changed += 'js/dados.js' }

# mapa do site: as três versões de cada unidade, com os idiomas ligados
$sm = Join-Path $root 'sitemap.xml'
$x = [IO.File]::ReadAllText($sm, $enc)
$x2 = [regex]::Replace($x, '(?m)^  <url><loc>https://reservamariscal\.com\.br/[a-z]+-\d{3}-reserva-(?:mariscal|araucaria)(?:-es|-en)?\.html</loc>.*?</url>\r?\n', '', 'Singleline')
$add = New-Object System.Text.StringBuilder
foreach ($u in $UNIDADES) {
  $alt = ($LANGS | ForEach-Object { $hl = @{ pt = 'pt-BR'; es = 'es'; en = 'en' }[$_]; "<xhtml:link rel=`"alternate`" hreflang=`"$hl`" href=`"$site$(FileOf $u.slug $_)`"/>" }) -join ''
  $alt += "<xhtml:link rel=`"alternate`" hreflang=`"x-default`" href=`"$site$(FileOf $u.slug 'pt')`"/>"
  foreach ($l in $LANGS) { [void]$add.Append("  <url><loc>$site$(FileOf $u.slug $l)</loc><lastmod>$hoje</lastmod><priority>0.7</priority>`n    $alt</url>`n") }
}
$x2 = $x2.Replace('</urlset>', $add.ToString() + '</urlset>')
if ($x2 -ne $x) { [IO.File]::WriteAllText($sm, $x2, $enc); $changed += 'sitemap.xml' }

if ($changed.Count) { Write-Output ('Atualizado: ' + $changed.Count + ' arquivos') } else { Write-Output 'Nada mudou.' }
