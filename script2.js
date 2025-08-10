
    const toggle = document.getElementById('toggle');
    const body = document.body;

    toggle.addEventListener ('change', () => {
        if (toggle.checked) {
            body.style.backgroundColor = 'orange';
        }
        else{
            body.style.backgroundColor = '';
        }
    });