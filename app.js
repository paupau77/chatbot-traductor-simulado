const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const fileInput = document.getElementById('file-input');
// Simula una “traducción” cambiando el texto y agregando un mensaje
function fakeTranslate(text) {
    return `<i>(Traducción simulada)</i>:<br>${text.split('').reverse().join('')}`;
}
// Simula traducción de archivos de texto
function fakeTranslateFile(content) {
    // Solo invierte el contenido como ejemplo
    return content.split('').reverse().join('');
}
function addMessage(content, sender = 'bot', isHTML = false) {
    const msg = document.createElement('div');
    msg.className = `message ${sender}`;
    if (isHTML) {
        msg.innerHTML = content;
    } else {
        msg.textContent = content;
    }
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}
// Maneja el envío de texto
chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    chatInput.value = '';
    setTimeout(() => {
        addMessage(fakeTranslate(text), 'bot', true);
    }, 700);
});
// Maneja archivos
fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    addFileMessage(file, 'user');
    // Solo traducimos archivos de texto
    if (/^text\//.test(file.type) || file.name.match(/\.(txt|csv|md|html)$/i)) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const content = event.target.result;
            const translated = fakeTranslateFile(content);
            // Crear archivo traducido para descarga
            const blob = new Blob([translated], {type: file.type});
            const url = URL.createObjectURL(blob);
            setTimeout(() => {
                addFileMessage({
                    name: `traducido_${file.name}`,
                    url,
                    translated: true,
                }, 'bot');
            }, 1200);
        };
        reader.readAsText(file);
    } else {
        setTimeout(() => {
            addMessage(
                `Solo puedo traducir archivos de texto (.txt, .md, .csv, etc).`,
                'bot'
            );
        }, 700);
    }
    // Limpia el input para permitir subir el mismo archivo de nuevo
    e.target.value = '';
});
function addFileMessage(file, sender = 'user') {
    const msg = document.createElement('div');
    msg.className = `message ${sender} file`;
    if (file.translated) {
        msg.innerHTML = `
            <span>Archivo traducido: </span>
            <a class="download-link" href="${file.url}" download="${file.name}">${file.name}</a>
        `;
    } else {
        msg.innerHTML = `
            <span>Archivo subido: </span>
            <span>${file.name}</span>
        `;
    }
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}
