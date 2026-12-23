/// <reference types="vite/client" />
// Marcação da tela do mapa de situação dentro do LS Projetos ("prancha em foco"): topo com o símbolo, a prancha em
// papel no meio e a barra de baixo com as gavetas e o Baixar DXF. Ids "mapa-" e classes "m-" (o kit tem ids e
// classes com os mesmos nomes).
export const idMapa = (nome: string): string => `mapa-${nome}`;

const MENOS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
const MAIS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const CERTO = '<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.3 5 8.7 9.5 3.5"/></svg>';
const canto = (x: number, y: number) =>
  `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="none" stroke="currentColor"/><rect x="${x}" y="${y}" width="5" height="5" fill="currentColor"/></svg>`;
const etapa = (id: string, texto: string) => `<li data-etapa="${id}"><span class="m-marca">${CERTO}</span>${texto}</li>`;

export const MARCACAO_MAPA = `<header class="m-topo">
  <button type="button" class="logo" title="Voltar ao início do LS Projetos"><img src="${import.meta.env.BASE_URL}marca/ls-projetos.svg" alt="LS Projetos"></button>
  <span class="m-ferramenta">Mapa de situação</span>
  <div class="m-arquivo" id="mapa-topo-arquivo" hidden>
    <span class="m-sep" aria-hidden="true"></span>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>
    <span class="m-nome" id="mapa-arquivo-nome"></span>
    <button type="button" class="m-link" id="mapa-abrir">Trocar</button>
    <div class="m-obra">
      <button type="button" class="m-obra-ficha" id="mapa-obra-ficha" aria-expanded="false" aria-controls="mapa-obra-lista-caixa" title="Local da obra: clique para escolher outro ponto do arquivo">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d42a20" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>
        <span id="mapa-obra-nome">Sem arquivo</span>
        <code id="mapa-obra-coord"></code>
        <svg class="m-seta" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="m-obra-caixa" id="mapa-obra-lista-caixa" hidden>
        <p>Pontos do arquivo</p>
        <ul class="m-candidatos" id="mapa-obra-lista"></ul>
      </div>
    </div>
  </div>
  <input type="file" id="mapa-entrada" accept=".kml,.kmz" hidden>
</header>

<main class="m-mesa" aria-label="Prévia do DXF">
  <div class="m-prancha" id="mapa-prancha">
    <div class="m-fio" id="mapa-fio" aria-hidden="true"></div>
    <div class="m-palco" id="mapa-palco"></div>

    <div class="m-vazio" id="mapa-vazio">
      <span class="m-icone"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4"/><path d="M7.5 8.5 12 4l4.5 4.5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg></span>
      <h1>Solte o KMZ aqui</h1>
      <p>KML ou KMZ do Google Earth. O arquivo não sai do seu computador.</p>
      <button type="button" class="m-escolher" id="mapa-escolher">Escolher arquivo</button>
      <form class="m-por-coord" id="mapa-coord-form">
        <label for="mapa-coord">Sem KMZ? Digite só a coordenada da obra</label>
        <div><input id="mapa-coord" type="text" placeholder="492174, 9166581" autocomplete="off" spellcheck="false" aria-describedby="mapa-coord-erro"><button type="submit">Gerar mapa</button></div>
        <p id="mapa-coord-erro" class="m-erro" role="alert"></p>
        <p>UTM ou latitude e longitude. A rota sai da cidade do Ceará mais perto.</p>
      </form>
    </div>

    <aside class="m-etapas" id="mapa-etapas" aria-live="polite" aria-label="Montando o mapa">
      <div class="m-cab"><b>Montando o mapa</b><span id="mapa-tempo">0,0 s</span></div>
      <ol>
        ${etapa('ler', 'Lendo o local da obra')}
        ${etapa('estradas', 'Buscando estradas')}
        ${etapa('rota', 'Traçando a rota')}
        ${etapa('desenho', 'Montando o desenho')}
      </ol>
      <div class="m-barra-etapas"><i id="mapa-barra-etapas"></i></div>
    </aside>
  </div>
</main>

<footer class="m-base">
  <div class="m-faixa" id="mapa-faixa" hidden>
    <div class="m-aviso" id="mapa-aviso" role="alert" hidden></div>
    <div class="m-sugestao" id="mapa-det-sugestao" hidden>
      <p>Caminho sugerido pelas estradinhas no detalhe da chegada</p>
      <button type="button" class="m-aceitar" id="mapa-det-aceitar">Aceitar</button>
      <button type="button" id="mapa-det-recusar">Recusar</button>
    </div>
    <div class="m-sugestao" id="mapa-rota-dica" hidden>
      <p>Clique na estrada por onde a rota deve passar</p>
      <button type="button" id="mapa-rota-cancelar">Cancelar</button>
    </div>
  </div>

  <nav class="m-doca" id="mapa-doca" aria-label="Ajustes do mapa" hidden>
    <button type="button" data-gaveta="rota" aria-expanded="false" aria-controls="mapa-g-rota">Rota <small id="mapa-rota-km"></small></button>
    <button type="button" data-gaveta="area" aria-expanded="false" aria-controls="mapa-g-area">Área</button>
    <button type="button" data-gaveta="detalhe" aria-expanded="false" aria-controls="mapa-g-detalhe">Detalhe</button>
    <button type="button" data-gaveta="cidades" aria-expanded="false" aria-controls="mapa-g-cidades">Cidades <small id="mapa-contagem"></small></button>
    <button type="button" data-gaveta="quadro" aria-expanded="false" aria-controls="mapa-g-quadro">Quadro</button>
    <span class="m-divisa" aria-hidden="true"></span>
    <button type="button" class="m-baixar" id="mapa-baixar" disabled>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>
      Baixar DXF
    </button>

    <section class="m-gaveta" id="mapa-g-rota" aria-label="Rota até a obra">
      <h2>Rota até a obra</h2>
      <div id="mapa-rota-auto" hidden>
        <h3 class="m-sub">Saindo de</h3>
        <ul class="m-fichas" id="mapa-rota-partidas"></ul>
        <h3 class="m-sub">Caminho</h3>
        <ul class="m-fichas" id="mapa-rota-opcoes"></ul>
        <div class="m-linha-g">
          <button type="button" class="m-link" id="mapa-rota-passar">Passar por outra estrada</button>
          <button type="button" class="m-link" id="mapa-rota-limpar">Voltar à rota do site</button>
        </div>
        <p class="m-ajuda">O site não sabe se a estrada está boa. Confira a rota antes de baixar.</p>
      </div>
      <form class="m-por-coord" id="mapa-coord2-form">
        <label for="mapa-coord2">Outra obra, só pela coordenada</label>
        <div><input id="mapa-coord2" type="text" placeholder="492174, 9166581" autocomplete="off" spellcheck="false" aria-describedby="mapa-coord2-erro"><button type="submit">Gerar mapa</button></div>
        <p id="mapa-coord2-erro" class="m-erro" role="alert"></p>
      </form>
    </section>

    <section class="m-gaveta" id="mapa-g-area" aria-label="Área do mapa">
      <h2>Área do mapa <small id="mapa-area-km"></small></h2>
      <div class="m-seg" role="group" aria-label="Área do mapa">
        <button type="button" id="mapa-afastar">${MENOS}Afastar</button>
        <button type="button" id="mapa-aproximar">${MAIS}Aproximar</button>
        <button type="button" id="mapa-proposta">Proposta</button>
      </div>
      <div class="m-linha-g">
        <button type="button" class="m-link" id="mapa-centralizar">Centralizar na obra</button>
        <button type="button" class="m-link" id="mapa-desfazer">Desfazer ajustes de texto</button>
      </div>
      <p class="m-ajuda">Arraste o mapa para mover a área. Arraste um texto para mudar o lugar dele. Proposta volta para a área inicial.</p>
    </section>

    <section class="m-gaveta" id="mapa-g-detalhe" aria-label="Detalhe da chegada">
      <h2>Detalhe da chegada</h2>
      <label class="m-chave"><input type="checkbox" id="mapa-det-ligado" role="switch"><span>Ligado</span></label>
      <p class="m-ajuda" id="mapa-det-sem" hidden>Obra na beira da rodovia: sem detalhe</p>
      <div class="m-cantos" id="mapa-det-cantos" role="group" aria-label="Canto do detalhe">
        <button type="button" data-canto="auto">Automático</button>
        <button type="button" data-canto="se" aria-label="Em cima à esquerda" title="Em cima à esquerda">${canto(3, 3)}</button>
        <button type="button" data-canto="sd" aria-label="Em cima à direita" title="Em cima à direita">${canto(8, 3)}</button>
        <button type="button" data-canto="ie" aria-label="Embaixo à esquerda" title="Embaixo à esquerda">${canto(3, 8)}</button>
        <button type="button" data-canto="id" aria-label="Embaixo à direita" title="Embaixo à direita">${canto(8, 8)}</button>
      </div>
      <div class="m-seg" role="group" aria-label="Área do detalhe">
        <button type="button" id="mapa-det-afastar">${MENOS}Afastar</button>
        <button type="button" id="mapa-det-aproximar">${MAIS}Aproximar</button>
        <button type="button" id="mapa-det-proposta">Proposta</button>
      </div>
      <p class="m-ajuda">Arraste dentro do quadrinho para mover a área dele; a roda do mouse aproxima.</p>
      <div class="m-rolagem">
        <div id="mapa-det-viradas-grupo" hidden>
          <h3 class="m-sub">Coordenadas das viradas</h3>
          <ul class="m-fichas" id="mapa-det-viradas"></ul>
        </div>
        <div id="mapa-det-refs-grupo" hidden>
          <h3 class="m-sub">Referências</h3>
          <ul class="m-fichas" id="mapa-det-refs"></ul>
        </div>
      </div>
    </section>

    <section class="m-gaveta" id="mapa-g-cidades" aria-label="Cidades">
      <h2>Cidades no mapa</h2>
      <ul class="m-fichas m-rolagem" id="mapa-fichas"></ul>
      <p class="m-ajuda">Em itálico: distrito.</p>
    </section>

    <section class="m-gaveta" id="mapa-g-quadro" aria-label="Quadro da prancha">
      <h2>Quadro da prancha</h2>
      <div class="m-medidas">
        <div class="m-campo"><label for="mapa-largura">Largura</label><input id="mapa-largura" type="text" value="124,6" inputmode="decimal"></div>
        <div class="m-campo"><label for="mapa-altura">Altura</label><input id="mapa-altura" type="text" value="113" inputmode="decimal"></div>
      </div>
      <label class="m-marcar"><input type="checkbox" id="mapa-credito" checked> Crédito da base no desenho</label>
      <p class="m-ajuda" id="mapa-base-data">Base do Ceará</p>
    </section>
  </nav>

  <p class="m-credito">Estradas © colaboradores do OpenStreetMap (ODbL). Municípios: IBGE. <span id="mapa-credito-data"></span></p>
</footer>
`;
