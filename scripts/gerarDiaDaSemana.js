
function gerarDataCompleta() {
    const diaDaSemana = new Date().toLocaleDateString("en-US", {
        weekday: "long"
    });
    const data = new Date().toLocaleDateString("en-US")
    const hora = new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "numeric"
    })

    const dataCompleta = `${diaDaSemana} (${data}) at ${hora}`
    return dataCompleta;
}

export default gerarDataCompleta;