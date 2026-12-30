(function () {
  function compreender(pedido) {
    const texto = pedido.toLowerCase();

    if (
      texto.includes("comunicar") ||
      texto.includes("mandar mensagem") ||
      texto.includes("enviar mensagem")
    ) {
      const destinatario = texto.includes("mãe")
        ? "mãe"
        : null;

      const canal = texto.includes("whatsapp")
        ? "WhatsApp"
        : texto.includes("sms")
        ? "SMS"
        : null;

      return {
        intencao: "comunicar",
        destinatario: destinatario,
        canal: canal,
        resposta: canal
          ? "Vamos preparar a comunicação."
          : "Queres comunicar por WhatsApp ou SMS?"
      };
    }

    return {
      intencao: "não identificada",
      resposta: "Podes explicar o que precisas?"
    };
  }

  window.PONTE_CEREBRO = { compreender };
})();
