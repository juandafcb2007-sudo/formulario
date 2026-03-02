// Actualiza la vista previa mientras el usuario escribe
function updateCV() {
    document.getElementById('out-nombre').innerText = document.getElementById('in-nombre').value || "Tu Nombre";
    document.getElementById('out-puesto').innerText = document.getElementById('in-puesto').value || "Profesión";
    document.getElementById('out-email').innerText = document.getElementById('in-email').value;
    document.getElementById('out-perfil').innerText = document.getElementById('in-perfil').value;
    document.getElementById('out-exp').innerText = document.getElementById('in-exp').value;
}

// Genera y descarga el PDF
function downloadPDF() {
    const element = document.getElementById('cv-preview');
    
    // Configuración de la descarga
    const opt = {
        margin:       0,
        filename:     'Mi_Curriculum.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Ejecutar la conversión
    html2pdf().set(opt).from(element).save();
}