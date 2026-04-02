const playlistSongs = document.getElementById('playlist-songs');

const playButton = document.getElementById('play');
const pauseButton = document.getElementById('pause');
const nextButton = document.getElementById('next');
const previousButton = document.getElementById('previous');

const playingSong = document.getElementById('player-song-title');
const songArtist = document.getElementById('player-song-artist');
const albumArtImg = document.querySelector('#player-album-art img');

const allSongs = [
	{
		id: 0,
		title: 'Helix Dreams',
		artist: 'T. Schürger',
		duration: '5:32',
		src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
		albumArt: 'https://picsum.photos/id/101/300/300',
	},
	{
		id: 1,
		title: 'Digital Horizon',
		artist: 'T. Schürger',
		duration: '6:10',
		src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
		albumArt: 'https://picsum.photos/id/102/300/300',
	},
	{
		id: 2,
		title: 'Synthetic Nights',
		artist: 'Test Audio',
		duration: '1:30',
		src: 'https://file-examples.com/storage/fe1c0e2e3a06a0de2d7c1a8/2017/11/file_example_MP3_700KB.mp3',
		albumArt: 'https://picsum.photos/id/103/300/300',
	},
	{
		id: 3,
		title: 'Ambient Flow',
		artist: 'Sample Library',
		duration: '2:05',
		src: 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3',
		albumArt: 'https://picsum.photos/id/104/300/300',
	},
	{
		id: 4,
		title: 'Echo Pulse',
		artist: 'Sample Library',
		duration: '3:12',
		src: 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3',
		albumArt: 'https://picsum.photos/id/105/300/300',
	},
];

const audio = new Audio();

const userData = {
	songs: allSongs,
	currentSong: null,
	songCurrentTime: 0,
};

function renderPlaylist() {
	playlistSongs.innerHTML = '';

	userData.songs.forEach((song) => {
		const li = document.createElement('li');
		li.className = 'playlist-song';
		li.id = `song-${song.id}`;

		const button = document.createElement('button');
		button.className = 'playlist-song-info';

		button.innerHTML = `<span class="playlist-song-title">${song.title}</span> <span class="playlist-song-artist">${song.artist}</span> <span class="playlist-song-duration">${song.duration}</span>`;

		button.addEventListener('click', () => playSong(song.id));

		li.appendChild(button);
		playlistSongs.appendChild(li);
	});
}

function setPlayerDisplay() {
	playingSong.textContent = userData.currentSong?.title || '';
	songArtist.textContent = userData.currentSong?.artist || '';

	if (userData.currentSong) {
		albumArtImg.src = userData.currentSong.albumArt;
	}
}

function highlightCurrentSong() {
	document
		.querySelectorAll('.playlist-song')
		.forEach((el) => el.removeAttribute('aria-current'));

	const songEl = document.getElementById(`song-${userData.currentSong?.id}`);

	if (songEl) {
		songEl.setAttribute('aria-current', 'true');
	}
}

function playSong(id, reset = true) {
	const song = userData.songs.find((song) => song.id === id);

	if (!song) return;

	if (!userData.currentSong || userData.currentSong.id !== song.id) {
		audio.src = song.src;
		audio.title = song.title;
	}

	if (reset) {
		audio.currentTime = 0;
	} else {
		audio.currentTime = userData.songCurrentTime;
	}

	userData.currentSong = song;

	playButton.classList.add('playing');

	setPlayerDisplay();
	highlightCurrentSong();

	audio.play();
}

function pauseSong() {
	userData.songCurrentTime = audio.currentTime;

	playButton.classList.remove('playing');

	audio.pause();
}

function getCurrentIndex() {
	return userData.songs.indexOf(userData.currentSong);
}

function playNextSong() {
	if (!userData.currentSong) {
		playSong(userData.songs[0].id);
		return;
	}

	const nextSong = userData.songs[getCurrentIndex() + 1];

	if (nextSong) {
		playSong(nextSong.id);
	}
}

function playPreviousSong() {
	if (!userData.currentSong) return;

	const prevSong = userData.songs[getCurrentIndex() - 1];

	if (prevSong) {
		playSong(prevSong.id);
	}
}

playButton.addEventListener('click', () => {
	if (!userData.currentSong) {
		playSong(userData.songs[0].id);
	} else {
		playSong(userData.currentSong.id, false);
	}
});

pauseButton.addEventListener('click', pauseSong);

nextButton.addEventListener('click', playNextSong);

previousButton.addEventListener('click', playPreviousSong);

audio.addEventListener('ended', playNextSong);

renderPlaylist();
