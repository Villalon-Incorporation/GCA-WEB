document.addEventListener('DOMContentLoaded', () => {
    //
    // --- VIDEO OVERLAY FUNCTIONALITY ---
    //
    const expandVideoButton = document.getElementById('expandVideoButton');
    const fullScreenVideoOverlay = document.getElementById('fullScreenVideoOverlay');
    const closeVideoOverlayButton = document.getElementById('closeVideoOverlay');
    const headerVideo = document.querySelector('.header .responsive-video');
    const overlayVideo = document.querySelector('.overlay-video');

    if (expandVideoButton && fullScreenVideoOverlay && overlayVideo) {
        expandVideoButton.addEventListener('click', () => {
            fullScreenVideoOverlay.style.display = 'flex';
            // Pause the background video and play the overlay video
            if (headerVideo) {
                headerVideo.pause();
            }
            overlayVideo.play();
        });

        closeVideoOverlayButton.addEventListener('click', () => {
            fullScreenVideoOverlay.style.display = 'none';
            // Pause the overlay video when closing
            overlayVideo.pause();
            // If the header video exists, restart it
            if (headerVideo) {
                headerVideo.play();
            }
        });

        // Close the overlay if a user clicks outside the video
        fullScreenVideoOverlay.addEventListener('click', (event) => {
            if (event.target === fullScreenVideoOverlay) {
                fullScreenVideoOverlay.style.display = 'none';
                overlayVideo.pause();
                if (headerVideo) {
                    headerVideo.play();
                }
            }
        });
    }

    //
    // --- FEEDBACK FORM FUNCTIONALITY ---
    //
    const feedbackForm = document.getElementById('feedbackForm');
    const feedbackResponse = document.getElementById('feedbackResponse');

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // In a real-world application, you would send this data to a server
            // For now, we will just simulate a submission with a success message
            console.log('Feedback submitted:', {
                name: feedbackForm.feedbackName.value,
                feedback: feedbackForm.feedbackText.value,
                champFound: feedbackForm.champFound ? feedbackForm.champFound.checked : false
            });

            feedbackResponse.textContent = 'Thank you for your feedback! We appreciate your input.';
            feedbackResponse.style.display = 'block';

            feedbackForm.reset();
        });
    }

});
