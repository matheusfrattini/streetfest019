/* Publique como aplicativo da Web somente depois de configurar SHEET_ID. */
function doPost(e) {
  const responder = (ok) => ContentService.createTextOutput(JSON.stringify({ ok }))
    .setMimeType(ContentService.MimeType.JSON);
  let trava;
  try {
    const dados = JSON.parse(e.postData.contents);
    const limites = { nome: 160, email: 254, telefone: 40, mensagem: 4000 };
    const campos = Object.keys(limites);
    if (!campos.every(chave => typeof dados[chave] === "string" && dados[chave].trim() && dados[chave].length <= limites[chave])) return responder(false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim())) return responder(false);
    const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
    if (!id) return responder(false);
    const planilha = SpreadsheetApp.openById(id);
    const nomeAba = PropertiesService.getScriptProperties().getProperty("SHEET_TAB") || "Contatos";
    const aba = planilha.getSheetByName(nomeAba);
    if (!aba) return responder(false);
    // Evita interpretar dados enviados pelo formulário como fórmulas na planilha.
    const comoTexto = valor => /^[\s]*[=+\-@]/.test(valor) ? "'" + valor : valor;
    trava = LockService.getScriptLock();
    trava.waitLock(10000);
    aba.appendRow([new Date(), ...campos.map(chave => comoTexto(dados[chave].trim()))]);
    return responder(true);
  } catch (erro) {
    console.error("Falha ao registrar contato", erro);
    return responder(false);
  } finally {
    if (trava && trava.hasLock()) trava.releaseLock();
  }
}
