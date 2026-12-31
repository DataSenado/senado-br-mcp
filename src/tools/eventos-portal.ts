// Leitura interativa. Os arquivos de extração e fusão do acervo também
// identificam o leitor persistido, por isso a navegação do MCP fica aqui.
import { ecidadaniaFetchError, fetchPage, PRAZO_LEITURA_DE_AGORA_MS } from "../scraper/ecidadania.js";
import { findLastPageEventos, parseEventoListingPage } from "../scraper/eventos-listagem.js";

/** Só o número vem da paginação. O endereço de leitura permanece no portal. */
export function caminhoDaListagem(pagina: number): string {
  return `/principalaudiencia?p=${pagina}`;
}

/** A ausência de cartões pode indicar mudança no HTML. Não a guardar como lista vazia. */
export async function lerPaginaDeEventos(pagina: number) {
  const html = await fetchPage(caminhoDaListagem(pagina), { prazoMs: PRAZO_LEITURA_DE_AGORA_MS });
  const itens = parseEventoListingPage(html);
  if (!itens.length) throw ecidadaniaFetchError("A listagem de eventos do e-Cidadania veio sem nenhum evento", true, "fonte");
  return { itens, maiorPagina: findLastPageEventos(html) };
}
