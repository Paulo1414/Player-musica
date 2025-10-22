// getElementbyId atribui um elemento a uma variavel através do id do elemento
const songName = document.getElementById('song-name');
const bandName = document.getElementById('band-name');
const song = document.getElementById('audio');
const cover = document.getElementById('cover');
const play = document.getElementById('play');
const next = document.getElementById('next');
const previous = document.getElementById('previous');
const currentProgress = document.getElementById('current-progress');
const progressContainer = document.getElementById('progress-container');
const  shuffleButton = document.getElementById('shuffle');
const  repeatButton = document.getElementById('repeat');
const  songTime = document.getElementById('song-time');
const  totalTime = document.getElementById('total-time');
const likeButton = document.getElementById('like');

//objeto da música as you are criado com caracteristica chave : valor
const asYouWere = {
    songName : 'As You Were',
    artist : 'TrackTribe',
    file: 'as_you_were',
    liked: false,
}

const boomBapFlick = {
    songName : 'Boom Bap Flick',
    artist : 'Quincas Moreira',
    file: 'boom_bap_flick',
    liked: false,
}


const cantHide = {
    songName : 'Can\'t Hide',
    artist : 'Otis Mcdonald',
    file: 'cant_hide',
    liked: true,
}

//variaveis com valores booleanos iniciados como falso
let isShuffled = false;
let isPlaying = false;
let repeatOn = false;

//constant playlist armazenando as musicas no storage do site para deixar "pré carregadas" para casos de incidentes onde não e possivel acessar internet
const playlist = JSON.parse(localStorage.getItem('playlist')) ?? [asYouWere, boomBapFlick, cantHide];
let index = 0;
let sortedPlaylist = [...playlist];

/*classe playsong, utiliza propriedade play para selecionar uma classe localizada em um botão
remove a propriedade da imagem "play" do botão e substitui pela imagem "pause" */
function playSong(){
    play.querySelector('.bi').classList.remove('bi-play-circle-fill');
    play.querySelector('.bi').classList.add('bi-pause-circle-fill');
    
    song.play()
    isPlaying = true;
}

/*classe pausesong, faz o processo inverso da playsong */
function pauseSong(){
    play.querySelector('.bi').classList.add('bi-play-circle-fill');
    play.querySelector('.bi').classList.remove('bi-pause-circle-fill');
    
    
    song.pause();
    isPlaying = false;
}

/**classe para decidir se a musica será pausada ou despausada ao clicar no botao play/pause */
function playPauseDecider(){
    if(isPlaying === true){
        pauseSong();
    }else{
        playSong();
    }
}

/**carrega as imagens, musicas e mensagens pré selecionadas para o site */
function initializeSong(){
    cover.src = `images/${sortedPlaylist[index].file}.webp`;
    song.src = `songs/${sortedPlaylist[index].file}.mp3`;
    songName.innerText = sortedPlaylist[index].songName;
    bandName.innerText = sortedPlaylist[index].artist;
    likeButtonRender();
}

/**som anterior, verifica se a faixa do som e igual a 0, se sim,
 * calcula o valor total de musicas menos 1, se não, pega a faixa em que se encontra
 * e calcula -1 */
function previousSong(){
    if(index === 0){
        index = sortedPlaylist.length -1;
    }else{
    index = index -1
}
initializeSong();
playSong();
}


/**função proxima musica, verifica se a faixa atual e igual ao tamanho da playlist e subtrai 1
 * senão faz o index atual + 1
 */
function nextSong(){
    if(index === sortedPlaylist.length - 1){
        index =  0;
    }else{
    index = index +1
}
initializeSong();
playSong();
}


/** função para carregar imagem do botao gostei, verifica se o botão esta selecionado e troca imagem
 * de coração vazio por coração preenchido e vise versa
 */
function likeButtonRender(){
    if(sortedPlaylist[index].liked === true){
        likeButton.querySelector('.bi').classList.remove('bi-heart');
        likeButton.querySelector('.bi').classList.add('bi-heart-fill');
        likeButton.classList.add('button-active');
    }else{
           likeButton.querySelector('.bi').classList.add('bi-heart');
        likeButton.querySelector('.bi').classList.remove('bi-heart-fill');
        likeButton.classList.remove('button-active');
    }
}


/*função para atualizar barra de progresso, 
calcula a posição atual da musica - a duração da musica multiplicado por 100 para obter um numero inteiro
com esse numero renderiza a propriedade barwidth do css com uma porcentagem do valor*/
function updateProgress(){

const barWidth = (song.currentTime/song.duration)*100;
currentProgress.style.setProperty('--progress', `${barWidth}%`);
updateCurrentTime();
}


/**função que verifica a posiçao clicada da barra e posiciona o cursor */
function jumpTo(event){

    const width = progressContainer.clientWidth;
    const clickPosition = event.offsetX;
    const jumpToTime =  (clickPosition/width)*song.duration;
    song.currentTime = jumpToTime;

}


/**função para criar uma ordem aleatoria nas musicas */
function shuffleArray(preShuffleArray){
    let size = sortedPlaylist.length;
    let currentIndex = size - 1;
    while(currentIndex>0){
        let randomIndex = Math.floor(Math.random()*size);
        let aux = preShuffleArray[currentIndex];
        preShuffleArray[currentIndex] = preShuffleArray[randomIndex];
        preShuffleArray[randomIndex] = aux;
        currentIndex -= 1;

    }
}



/**função que verifica se o botão de aleatorio esta selecionado e renderiza a imagem como selecionada
 * caso não esteja e vise versa
 */
function shuffleButtonClickled(){
    if(isShuffled === false){
        isShuffled = true;
        shuffleArray(sortedPlaylist);
        shuffleButton.classList.add('button-active');
    }else{
        isShuffled = false;
        sortedPlaylist = [...playlist];
        shuffleButton.classList.remove('button-active');
    }


}

/**verifica se o botão de repetir esta selecionado */
function repeatButtonClickled(){

    if(repeatOn === false){
        repeatOn = true;
        repeatButton.classList.add('button-active'); 
    }
    else{
        repeatOn = false;
        repeatButton.classList.remove('button-active'); 
    }
}

/**verifica se o bot~]ao de repetir esta selecionado se sim repete a musica se nao vai para proxima */
function nextOrRepeat(){
    if(repeatOn === false){
        nextSong();
    }else{
        playSong();
    }
}


/*transforma os segundos para minutos horas e segundos para acompahar o tempo da musica*/
function toHHMMSS(originalNumber){
    let hours = Math.floor(originalNumber/3600);
    let min = Math.floor((originalNumber - hours * 3600)/60);
    let secs = Math.floor(originalNumber - hours*3600 - min*60);

    return `${hours.toString().padStart(2,'0')}:${min.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
    
}

/**renderiza o tempo atual em que a faixa esta percorrendo */
function updateCurrentTime(){
    songTime.innerText = toHHMMSS(song.currentTime);
}

/*mostra o tempo total que a musica tem*/
function updateTotalTime(){
    totalTime.innerText =  toHHMMSS(song.duration);
   
}

/*verifica se o botão de gostei esta selecionado se sim adiciona a musica ao localstorage*/
function likeButtonClicked(){
 if(sortedPlaylist[index].liked === false){
    sortedPlaylist[index].liked = true;
 }else{
    sortedPlaylist[index].liked = false;
 }
 likeButtonRender();
 localStorage.setItem('playlist', JSON.stringify(playlist));
}

/*iniciar musica*/
initializeSong();

/**nessa parte são utilizadas funções proprias de ações da biblioteca javascript para 
 * funcionarem como "ouvintes" de quando acontecerem as ações de nossas funcoes na pagina e ativar as funcoes que criamos
 */
play.addEventListener('click', playPauseDecider);
previous.addEventListener('click', previousSong);
next.addEventListener('click', nextSong);
song.addEventListener('timeupdate', updateProgress);
song.addEventListener('ended', nextOrRepeat);
progressContainer.addEventListener('click', jumpTo);
shuffleButton.addEventListener('click', shuffleButtonClickled);
repeatButton.addEventListener('click', repeatButtonClickled);
song.addEventListener('loadedmetadata', updateTotalTime);
likeButton.addEventListener('click', likeButtonClicked)