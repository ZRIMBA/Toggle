
    const toggle = document.getElementById('toggle');
    const body = document.body;

    toggle.addEventListener('change', () => {
        if (toggle.checked) {
            body.style.backgroundColor = '#333'; // couleur quand ckeckbox activé (noir)
        } else {
            body.style.backgroundColor = ''; // couleur par défaut (héritée de CSS)
        }
    });
