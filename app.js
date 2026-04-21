document.addEventListener('DOMContentLoaded', () => {
    const sendBtn = document.getElementById('sendBtn');
    const addHeaderBtn = document.getElementById('addHeaderBtn');
    const headersContainer = document.getElementById('headersContainer');

    // 1. Ajouter une ligne de Header
    addHeaderBtn.addEventListener('click', () => {
        const newRow = document.createElement('div');
        newRow.className = 'row header-row';
        newRow.innerHTML = `
            <input type="text" class="h-key" placeholder="Header key">
            <input type="text" class="h-value" placeholder="Header value">
            <button class="remove-btn">-</button>
        `;
        headersContainer.appendChild(newRow);

        // Gérer la suppression de la ligne
        newRow.querySelector('.remove-btn').onclick = () => newRow.remove();
    });

    // 2. Exécuter la requête
    sendBtn.addEventListener('click', async () => {
        const url = document.getElementById('url').value;
        const method = document.getElementById('method').value;
        const body = document.getElementById('body').value;
        const resBody = document.getElementById('resBody');
        const startTime = Date.now();

        // Récupération des headers dynamiques
        const headers = {};
        document.querySelectorAll('.header-row').forEach(row => {
            const key = row.querySelector('.h-key').value;
            const val = row.querySelector('.h-value').value;
            if (key) headers[key] = val;
        });

        resBody.innerText = "Chargement en cours...";

        try {
            const options = { method, headers };
            
            // On n'ajoute un body que si la méthode le permet
            if (['POST', 'PUT', 'PATCH'].includes(method) && body.trim() !== "") {
                options.body = body;
            }

            const response = await fetch(url, options);
            const duration = Date.now() - startTime;
            
            // Mise à jour des infos de statut
            document.getElementById('resStatus').innerText = `${response.status} ${response.statusText}`;
            document.getElementById('resTime').innerText = duration;

            // Lecture et formatage de la réponse
            const text = await response.text();
            try {
                const json = JSON.parse(text);
                resBody.innerText = JSON.stringify(json, null, 2);
            } catch {
                resBody.innerText = text || "(Réponse vide)";
            }

        } catch (err) {
            resBody.innerText = "ERREUR DE RÉSEAU : " + err.message;
            document.getElementById('resStatus').innerText = "ERROR";
        }
    });
});