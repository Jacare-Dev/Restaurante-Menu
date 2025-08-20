
document.addEventListener('DOMContentLoaded', () => {
    const audioPlayer = document.getElementById('audioPlayer');
    const currentTrackName = document.getElementById('currentTrackName');
    const addMusicForm = document.getElementById('addMusicForm');
    const musicNameInput = document.getElementById('musicName');
    const musicUrlInput = document.getElementById('musicUrl');
    const playlistUl = document.getElementById('playlist');

    let playlist = []; // Array para armazenar as músicas

    // --- Funções de Utilitário ---

    // Salva a playlist no localStorage
    function savePlaylist() {
        localStorage.setItem('myPersonalPlaylist', JSON.stringify(playlist));
    }

    // Carrega a playlist do localStorage
    function loadPlaylist() {
        const storedPlaylist = localStorage.getItem('myPersonalPlaylist');
        if (storedPlaylist) {
            playlist = JSON.parse(storedPlaylist);
            renderPlaylist(); // Renderiza as músicas carregadas
        }
    }

    // Renderiza a playlist na interface
    function renderPlaylist() {
        playlistUl.innerHTML = ''; // Limpa a lista existente
        playlist.forEach((music, index) => {
            const listItem = document.createElement('li');
            listItem.setAttribute('data-index', index); // Adiciona um índice para fácil remoção

            const musicTitleSpan = document.createElement('span');
            musicTitleSpan.classList.add('music-title');
            musicTitleSpan.textContent = music.name;
            musicTitleSpan.addEventListener('click', () => playMusic(index)); // Toca a música ao clicar no título

            const actionsDiv = document.createElement('div');
            actionsDiv.classList.add('music-actions');

            const deleteButton = document.createElement('button');
            deleteButton.innerHTML = '&times;'; // Símbolo de "X"
            deleteButton.title = 'Remover música';
            deleteButton.addEventListener('click', () => removeMusic(index)); // Remove a música

            actionsDiv.appendChild(deleteButton);
            listItem.appendChild(musicTitleSpan);
            listItem.appendChild(actionsDiv);
            playlistUl.appendChild(listItem);
        });
    }

    // Toca uma música da playlist
    function playMusic(index) {
        if (index >= 0 && index < playlist.length) {
            const music = playlist[index];
            audioPlayer.src = music.url;
            audioPlayer.play();
            currentTrackName.textContent = music.name;
        }
    }

    // Adiciona uma nova música
    addMusicForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Evita o recarregamento da página

        const name = musicNameInput.value.trim();
        const url = musicUrlInput.value.trim();

        if (name && url) {
            playlist.push({ name, url });
            savePlaylist();
            renderPlaylist();
            musicNameInput.value = ''; // Limpa os campos
            musicUrlInput.value = '';
        } else {
            alert('Por favor, preencha o nome e o link da música.');
        }
    });

    // Remove uma música
    function removeMusic(indexToRemove) {
        if (confirm('Tem certeza que deseja remover esta música?')) {
            playlist.splice(indexToRemove, 1); // Remove 1 elemento a partir do índice
            savePlaylist();
            renderPlaylist();
            
            // Se a música que estava tocando foi removida, resetar o player
            if (audioPlayer.src === playlist[indexToRemove]?.url) {
                audioPlayer.pause();
                audioPlayer.src = '';
                currentTrackName.textContent = 'Nenhuma música selecionada';
            }
        }
    }

    // --- Inicialização ---
    loadPlaylist(); // Carrega as músicas ao iniciar a página
});
