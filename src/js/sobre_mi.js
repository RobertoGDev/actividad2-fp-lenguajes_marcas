const tecnologias = document.querySelectorAll('#table-skills tbody tr');

const niveles = [
    { nombre: 'Básico', color: 'bg-danger', progress: '25%' },
    { nombre: 'Intermedio', color: 'bg-warning', progress: '50%' },
    { nombre: 'Avanzado', color: 'bg-success', progress: '80%' },
    { nombre: 'Experto', color: 'bg-success', progress: '100%' }
];



tecnologias.forEach(tech => {
    
    const nivel = tech.querySelector('td:nth-child(2)');
    texto = nivel.textContent.trim();

    // Creamos un progress y lo inyectamos
    const progress = document.createElement('div');
    progress.classList.add('progress', 'mt-2');
    const progressBar = document.createElement('div');
    progressBar.classList.add('progress-bar', 'progress-bar-striped', 'progress-bar-animated', );
    const nivelData = niveles.find(n => n.nombre === texto);
    if (nivelData) {
        progressBar.classList.add(nivelData.color);
        progressBar.style.width = nivelData.progress;
    }
    // anulamos el texto original
    nivel.textContent = '';
    progress.appendChild(progressBar);
    nivel.appendChild(progress);
    console.log(nivel);
});
