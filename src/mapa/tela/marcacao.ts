// Marcação da tela do mapa de situação dentro do LS Projetos: a mesma do site do mapa, com ids "mapa-" e classes "m-"
// (o kit tem ids e classes com os mesmos nomes), e a barra preta com o logo que volta ao início.
export const idMapa = (nome: string): string => `mapa-${nome}`;

export const MARCACAO_MAPA = `<header class="m-topo">
  <button type="button" class="logo" title="Voltar ao início do LS Projetos">LS Projetos</button>
  <span class="m-ferramenta">Mapa de situação</span>
</header>
<div class="m-mesa">
<main class="m-painel" aria-label="Ajustes do mapa de situação">
      <div class="m-cabeca">
        <h1>Mapa de situação</h1>
        <p id="mapa-base-data">Base do Ceará</p>
      </div>

      <div class="m-grupos">
        <section class="m-grupo">
          <h2>Arquivo</h2>
          <div class="m-soltar" id="mapa-soltar">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>
            <div>
              <div class="m-nome" id="mapa-arquivo-nome">Nenhum arquivo</div>
              <div class="m-det" id="mapa-arquivo-det">Solte o KML ou KMZ do Google Earth aqui</div>
            </div>
            <button class="m-link" type="button" id="mapa-abrir">Abrir</button>
            <input type="file" id="mapa-entrada" accept=".kml,.kmz" hidden>
          </div>
        </section>

        <section class="m-grupo">
          <h2>Local da obra</h2>
          <div class="m-obra" id="mapa-obra-cartao">
            <span class="m-alvo" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff4040" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/></svg>
            </span>
            <span class="m-nome" id="mapa-obra-nome">Sem arquivo</span>
            <code id="mapa-obra-coord"></code>
          </div>
          <details class="m-outros" id="mapa-obra-outros" hidden>
            <summary class="m-link">Escolher outro ponto</summary>
            <ul class="m-candidatos" id="mapa-obra-lista"></ul>
          </details>
        </section>

        <section class="m-grupo">
          <h2>Área do mapa</h2>
          <div class="m-segmentado" role="group" aria-label="Área do mapa">
            <button type="button" id="mapa-afastar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>Afastar</button>
            <button type="button" id="mapa-aproximar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Aproximar</button>
            <button type="button" id="mapa-proposta">Proposta</button>
          </div>
          <p class="m-ajuda">Arraste o mapa para mover a área e arraste um texto para mudar o lugar dele. Proposta volta para a área inicial.</p>
          <button class="m-link" type="button" id="mapa-desfazer">Desfazer ajustes de texto</button>
        </section>

        <section class="m-grupo">
          <h2>Cidades <small id="mapa-contagem"></small></h2>
          <ul class="m-fichas" id="mapa-fichas"></ul>
        </section>

        <section class="m-grupo">
          <h2>Detalhe da chegada</h2>
          <label class="m-chave"><input type="checkbox" id="mapa-det-ligado" role="switch"><span>Ligado</span></label>
          <p class="m-ajuda" id="mapa-det-sem" hidden>Obra na beira da rodovia: sem detalhe</p>
          <div class="m-segmentado m-cantos" id="mapa-det-cantos" role="group" aria-label="Canto do detalhe">
            <button type="button" data-canto="auto">Automático</button>
            <button type="button" data-canto="se" aria-label="Em cima à esquerda" title="Em cima à esquerda"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="none" stroke="currentColor"/><rect x="3" y="3" width="5" height="5" fill="currentColor"/></svg></button>
            <button type="button" data-canto="sd" aria-label="Em cima à direita" title="Em cima à direita"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="none" stroke="currentColor"/><rect x="8" y="3" width="5" height="5" fill="currentColor"/></svg></button>
            <button type="button" data-canto="ie" aria-label="Embaixo à esquerda" title="Embaixo à esquerda"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="none" stroke="currentColor"/><rect x="3" y="8" width="5" height="5" fill="currentColor"/></svg></button>
            <button type="button" data-canto="id" aria-label="Embaixo à direita" title="Embaixo à direita"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="none" stroke="currentColor"/><rect x="8" y="8" width="5" height="5" fill="currentColor"/></svg></button>
          </div>
          <div class="m-segmentado" role="group" aria-label="Área do detalhe">
            <button type="button" id="mapa-det-afastar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>Afastar</button>
            <button type="button" id="mapa-det-aproximar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Aproximar</button>
            <button type="button" id="mapa-det-proposta">Proposta</button>
          </div>
          <p class="m-ajuda">Arraste dentro do quadrinho para mover a área dele; a roda do mouse aproxima.</p>
          <div class="m-sugestao" id="mapa-det-sugestao" hidden>
            <p>Caminho sugerido pelas estradinhas</p>
            <div class="m-acoes">
              <button type="button" class="m-aceitar" id="mapa-det-aceitar">Aceitar</button>
              <button type="button" id="mapa-det-recusar">Recusar</button>
            </div>
          </div>
          <div id="mapa-det-viradas-grupo" hidden>
            <h3 class="m-sub">Coordenadas das viradas</h3>
            <ul class="m-fichas" id="mapa-det-viradas"></ul>
          </div>
          <div id="mapa-det-refs-grupo" hidden>
            <h3 class="m-sub">Referências</h3>
            <ul class="m-fichas" id="mapa-det-refs"></ul>
          </div>
        </section>

        <section class="m-grupo">
          <h2>Quadro da prancha</h2>
          <div class="m-medidas">
            <div class="m-campo"><label for="mapa-largura">Largura</label><input id="mapa-largura" type="text" value="124,6" inputmode="decimal"></div>
            <div class="m-campo"><label for="mapa-altura">Altura</label><input id="mapa-altura" type="text" value="113" inputmode="decimal"></div>
          </div>
          <label class="m-marcar"><input type="checkbox" id="mapa-credito" checked> Crédito da base no desenho</label>
        </section>
      </div>

      <div class="m-rodape">
        <button class="m-baixar" type="button" id="mapa-baixar" disabled>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>
          Baixar DXF
        </button>
        <p class="m-credito">Dados de estradas © colaboradores do OpenStreetMap (ODbL). Nomes de municípios: IBGE. <span id="mapa-credito-data"></span></p>
      </div>
    </main>

    <section class="m-previa" aria-label="Prévia do DXF">
      <div class="m-palco" id="mapa-palco">
        <p class="m-vazio" id="mapa-vazio">Solte aqui o KML ou KMZ do Google Earth.<br>O arquivo não sai do seu computador.</p>
      </div>

      <div class="m-topo-previa">
        <span class="m-aba">Prévia <strong>igual ao DXF</strong></span>
        <div class="m-camadas">
          <h3>Camadas</h3>
          <ul>
            <li><i class="m-c-estrada"></i>ESTRADA</li>
            <li><i class="m-c-branco"></i>ESTRADA_EIXO</li>
            <li><i class="m-c-rota"></i>ROTA</li>
            <li><i class="m-c-obra"></i>LOCAL_DA_OBRA</li>
            <li><i class="m-c-branco"></i>TEXTO</li>
          </ul>
        </div>
        <div class="m-ferramentas" role="group" aria-label="Vista">
          <button type="button" id="mapa-menos" aria-label="Afastar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg></button>
          <button type="button" id="mapa-mais" aria-label="Aproximar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
          <button type="button" id="mapa-centralizar">Centralizar na obra</button>
        </div>
      </div>

      <div class="m-aviso" id="mapa-aviso" role="alert" hidden></div>

      <div class="m-status">
        <span>UTM 24 Sul, SIRGAS 2000</span>
        <span>Obra <b id="mapa-st-obra">sem obra</b></span>
        <span>Área <b id="mapa-st-area">sem área</b></span>
        <span class="m-dir" id="mapa-st-situacao" aria-live="polite">Pronto</span>
        <span>Quadro <b id="mapa-st-quadro">124,6 × 113</b></span>
      </div>
    </section>
</div>
`;
