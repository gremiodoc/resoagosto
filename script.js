
function buscarCedula() {
    const cedulaInput = document.getElementById('cedulaInput').value.trim();
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = "Buscando...";
    
    fetch('resojubi.csv')
        .then(response => response.text())
        .then(data => {
            const rows = data.split('\n').slice(1); // Saltar cabecera
            let encontrado = false;
            rows.forEach(row => {
                const cols = row.split(';');
                let cedula = cols[0]?.replace(/\./g, ''); // quitar puntos
                if (cedula === cedulaInput) {
                    encontrado = true;
                    resultadoDiv.innerHTML = `
                        <table>
                            <tr><th>Nombre</th><th>Estado</th><th>Categoría</th></tr>
                            <tr>
                                <td>${cols[1]}</td>
                                <td>${cols[2]}</td>
                                <td>${cols[3]}</td>
                            </tr>
                        </table>`;
                }
            });
            if (!encontrado) {
                resultadoDiv.innerHTML = "<p style='color:red;'>Su cédula no fue hallada en este listado</p>";
            }
        })
        .catch(error => {
            resultadoDiv.innerHTML = "Error al cargar los datos";
            console.error(error);
        });
}
