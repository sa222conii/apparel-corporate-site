// Logo Animation Script
// Handles the initial logo animation on page load

document.addEventListener('DOMContentLoaded', function () {
    const logoOverlay = document.getElementById('logo-animation-overlay');
    const animatedLogo = document.getElementById('animated-logo');

    // Check if user has already seen the animation in this session
    const hasSeenAnimation = sessionStorage.getItem('logoAnimationSeen');

    if (hasSeenAnimation) {
        // Skip animation if already seen
        logoOverlay.classList.add('hidden');
        setTimeout(() => {
            logoOverlay.style.display = 'none';
        }, 500);
    } else {
        // Play animation
        playLogoAnimation();
    }
});

function playLogoAnimation() {
    const logoOverlay = document.getElementById('logo-animation-overlay');
    const logoParts = document.querySelectorAll('.logo-part');

    // Animation sequence
    // Last part (text) starts at 1.5s and takes 0.8s = completes at 2.3s
    // Wait a bit longer to let users see the complete logo
    setTimeout(() => {
        logoOverlay.classList.add('hidden');

        // Mark animation as seen
        sessionStorage.setItem('logoAnimationSeen', 'true');

        // Remove overlay from DOM after fade out
        setTimeout(() => {
            logoOverlay.style.display = 'none';
        }, 500);
    }, 3000); // Wait 3 seconds total (2.3s animation + 0.7s pause)
}

// Optional: Reset animation on page refresh (for development)
// Uncomment the line below to always show the animation
// sessionStorage.removeItem('logoAnimationSeen');
