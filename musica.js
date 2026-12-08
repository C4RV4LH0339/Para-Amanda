(() => {
    const trackUri = "spotify:track:7Dz7HqscJ0SnPV06jyVF52";
    const positionKey = "musicaSpotifyPosicaoMs";
    const storedPosition = Number(localStorage.getItem(positionKey));
    const resumePositionMs =
        Number.isFinite(storedPosition) && storedPosition > 0
            ? storedPosition
            : 0;
    let positionMs = resumePositionMs;
    let durationMs = 0;
    let isPaused = true;
    let lastUpdateAt = performance.now();

    function savePosition(value) {
        const position = Math.max(0, value);
        const completed = durationMs > 0 && position >= durationMs - 250;
        localStorage.setItem(positionKey, String(completed ? 0 : position));
    }

    window.onSpotifyIframeApiReady = IFrameAPI => {
        const player = document.getElementById("spotify-player");

        if (!player) {
            throw new Error("Elemento do player do Spotify não encontrado.");
        }

        IFrameAPI.createController(player, { uri: trackUri }, controller => {
            controller.addListener("playback_update", event => {
                const data = event.data;
                if (!Number.isFinite(data.position)) return;

                positionMs = data.position;
                durationMs = Number.isFinite(data.duration) ? data.duration : 0;
                isPaused = data.isPaused;
                lastUpdateAt = performance.now();
                savePosition(positionMs);
            });

            controller.addListener("ready", () => {
                if (resumePositionMs > 0) {
                    controller.seek(resumePositionMs / 1000);
                }
                controller.play();
            });
        });
    };

    window.addEventListener("pagehide", () => {
        const elapsedMs = isPaused ? 0 : performance.now() - lastUpdateAt;
        savePosition(positionMs + elapsedMs);
    });

    const spotifyApi = document.createElement("script");
    spotifyApi.src = "https://open.spotify.com/embed/iframe-api/v1";
    spotifyApi.async = true;
    document.head.appendChild(spotifyApi);
})();
