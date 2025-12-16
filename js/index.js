document.getElementById("hamburger-btn").addEventListener("click", ()=>{
    document.querySelector(".left").style.left = "0%";
})

document.querySelector(".close-btn").addEventListener("click", ()=>{
    document.querySelector(".left").style.left = "-150%";
} )


// Function to display welcome message and albums
async function displayalbums() {
    const cardcontainer = document.querySelector(".cardcontainer");
    
    // Create welcome screen HTML
    cardcontainer.innerHTML = `
        <div class="welcome-container">
            <h1>Welcome to Spotify Music Player</h1>
            <p class="lead">Your personal music streaming experience</p>
            <div class="welcome-features">
                <div class="feature-item">
                    <i class="bi bi-music-note-beamed d-block" style="font-size: 2.5rem; color: #1DB954; margin-bottom: 1.5rem;"></i>
                    <h4>Discover New Music</h4>
                    <p>Explore a vast collection of songs and playlists</p>
                </div>
                <div class="feature-item">
                    <i class="bi bi-collection-play"></i>
                    <h4>Create Playlists</h4>
                    <p>Build your own custom playlists</p>
                </div>
                <div class="feature-item">
                    <i class="bi bi-heart"></i>
                    <h4>Save Your Favorites</h4>
                    <p>Keep track of your favorite tracks</p>
                </div>
                <div class="feature-item">
                    <i class="bi bi-graph-up-arrow"></i>
                    <h4>Trending Now</h4>
                    <p class="mb-2 fw-bold">Explore Trending Music</p>
                    <p class="small">Stay updated with the latest hits and top charts</p>
                </div>
            </div>
            <div class="welcome-cta">
                <button id="getStartedBtn" class="btn btn-success get-started-btn">
                    <span class="get-text">Get</span>
                    <span class="started-text">Started</span>
                </button>
            </div>
            
            <!-- Albums will be loaded here -->
            <div class="trending-section">
                <h2>Trending Now</h2>
                <div class="albums-grid" id="albumsGrid"></div>
            </div>
        </div>
    `;

    // Add click event listener to the Get Started button
    document.getElementById('getStartedBtn').addEventListener('click', function() {
        window.location.href = 'signup.html';
    });

    // Load albums
    try {
        const response = await fetch('/songs/');
        const html = await response.text();
        const div = document.createElement('div');
        div.innerHTML = html;
        const anchors = div.getElementsByTagName('a');
        const albumsGrid = document.getElementById('albumsGrid');
        
        // Process each album
        for (const anchor of anchors) {
            if (anchor.href.includes('/songs/')) {
                const albumFolder = anchor.href.split('/').pop();
                if (albumFolder.includes('.') || albumFolder === '') continue;
                
                try {
                    const infoResponse = await fetch(`/songs/${albumFolder}/info.json`);
                    const albumInfo = await infoResponse.json();
                    
                    const albumCard = document.createElement('div');
                    albumCard.className = 'album-card';
                    albumCard.innerHTML = `
                        <div class="album-cover">
                            <img src="/songs/${albumFolder}/cover.jpg" alt="${albumInfo.title}">
                            <div class="play-overlay">
                                <i class="bi bi-play-fill"></i>
                            </div>
                        </div>
                        <div class="album-info">
                            <h4>${albumInfo.title}</h4>
                            <p>${albumInfo.description}</p>
                        </div>
                    `;
                    
                    // Add click event to play the album
                    albumCard.addEventListener('click', async () => {
                        try {
                            const songs = await getsongs(`songs/${albumFolder}`);
                            if (songs && songs.length > 0) {
                                playmusic(songs[0]);
                            }
                        } catch (error) {
                            console.error('Error playing album:', error);
                        }
                    });
                    
                    albumsGrid.appendChild(albumCard);
                } catch (error) {
                    console.error('Error loading album:', error);
                }
            }
        }
    } catch (error) {
        console.error('Error fetching albums:', error);
    }
}

async function main() {



    //Display all the albums on the page
    displayalbums()

   /* let modal = document.getElementById("registermodal");

    //adding click function to all cards if any card is clicked a modal should open
    document.addEventListener("DOMContentLoaded", ()=>{
        Array.from(document.getElementsByClassName("card")).forEach(e =>{
            e.addEventListener("click", item =>{    
            modal.style.display = "block";
            })
        })
    })

    //adding a close function to button inside the modal
    let button = document.getElementById("modal-close-btn");
    button.onclick = function(){
        modal.style.backgroundColor = "red";
    } */


    


}


main()