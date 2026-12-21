
function loadModal(path) {
    fetch(path)
        .then(response => response.text())
        .then(data => {
            document.getElementById('codeModal').innerHTML = data;
        });
}

loadModal('components/codeExamples.html');
