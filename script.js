
const main_video = document.querySelector('.main-video video');
const main_video_title = document.querySelector('.main-video .title');
const video_playlist = document.querySelector('.video-playlist .videos');

let data = [
    {
        'id': 'a1',
        'title': 'Neeraj Chopra Final_Tokyo 2020 Replay',
        'name': 'Neeraj Chopra Final_Tokyo 2020 Replay.mp4',
        'duration': '3:05',
        
    },

    {
        'id': 'a2',
        'title': 'Neymar penalty seals gold for hosts _ Rio 2016 Olympic Replay',
        'name': 'Neymar penalty seals gold for hosts _ Rio 2016 Olympic Replay.mp4',
        'duration': '2:10',
    },

    {
        'id': 'a3',
        'title': 'Phelps 200m Butterfly gold_Rio 2016 Replay',
        'name': 'Phelps 200m Butterfly gold_Rio 2016 Replay.mp4',
        'duration': '1:32',
    },

    {
        'id': 'a4',
        'title': 'Men 100m Final_Rio 2016 Replay',
        'name': 'Men 100m Final_Rio 2016 Replay.mp4',
        'duration': '11:42',
    },
    {
        'id': 'a5',
        'title': 'Nadal finally wins GOLD_Rio 2016',
        'name': 'Nadal finally wins GOLD_Rio 2016.mp4',
        'duration': '1:00',
    },
    
    
    {
        'id': 'a6',
        'title': 'The BEST of Mondo Duplantis at the Olympics',
        'name': 'The BEST of Mondo Duplantis at the Olympics.mp4',
        'duration': '6:05',
    },
    
    {
        'id': 'a7',
        'title': 'Lionel Messi at the Olympics!',
        'name': 'Lionel Messi at the Olympics!.mp4',
        'duration': '6:43',
    },
    

];

data.forEach((video, i) => {
    let video_element = `
                <div class="video" data-id="${video.id}">
                    <img src="images/play.svg" alt="">
                    <p>${i + 1 > 9 ? i + 1 : '0' + (i + 1)}. </p>
                    <h3 class="title">${video.title}</h3>
                    <p class="time">${video.duration}</p>
                </div>
    `;
    video_playlist.innerHTML += video_element;
})

let videos = document.querySelectorAll('.video');
videos[0].classList.add('active');
videos[0].querySelector('img').src = 'images/pause.svg';

videos.forEach(selected_video => {
    selected_video.onclick = () => {

        for (all_videos of videos) {
            all_videos.classList.remove('active');
            all_videos.querySelector('img').src = 'images/play.svg';

        }

        selected_video.classList.add('active');
        selected_video.querySelector('img').src = 'images/pause.svg';

        let match_video = data.find(video => video.id == selected_video.dataset.id);
        main_video.src = 'videos/' + match_video.name;
        main_video_title.innerHTML = match_video.title;
    }
});
