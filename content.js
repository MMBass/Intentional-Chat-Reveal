/**
 * LinkedIn Messaging Shield - Interactive Version
 * Hides the chat by default, reveals on user click.
 */
(() => {

    // ******TODO update the manifet focus only /messaging/ pages


    const SHIELD_ATTR = 'data-user-shield-active';
    const style = document.createElement('style');

    // 1. Define the high-specificity selector tied to our HTML attribute
    style.textContent = `
        html[${SHIELD_ATTR}="true"] body .scaffold-layout .scaffold-layout__detail,
        html[${SHIELD_ATTR}="true"] body .scaffold-layout--reflow .scaffold-layout__detail {
            display: none !important;
            visibility: hidden !important;
            flex: 0 0 0 !important;
        }
    `;
    document.documentElement.appendChild(style);

    // 2. Function to enable/disable the shield
    const setShield = (active) => {
        if (active) {
            document.documentElement.setAttribute(SHIELD_ATTR, "true");
        } else {
            document.documentElement.removeAttribute(SHIELD_ATTR);
        }
    };

    // 3. Initial State: Active
    setShield(true);

    // 4. Event Listener for your specific list container
    document.addEventListener('mousedown', (e) => {
        // We check if the click was inside the conversation list
        const isListClick = e.target.closest('.scaffold-layout__list-detail, .msg__list-detail');
        
        if (isListClick) {
            setShield(false);
            console.log('%c🛡️ User clicked the list. Shield deactivated.', 'color: #00ff00; font-weight: bold;');
        }
    }, true);

    // 5. Reset shield when navigating away (for SPA persistence)
    let lastUrl = location.href;
    new MutationObserver(() => {
        if (location.href !== lastUrl) {
            lastUrl = location.href;
            // If we move back to the main messaging or feed, reactivate shield
            if (!location.pathname.includes('/messaging/')) {
                setShield(true);
            }
        }
    }).observe(document.documentElement, { childList: true, subtree: true });

})();