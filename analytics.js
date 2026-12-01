/* Optional GA4 analytics. Set the public web-stream ID below to enable. */
(() => {
    const measurementId = 'G-QH09NEZTQ5';
    const productionHosts = ['alimofrad.com', 'www.alimofrad.com'];
    if (!/^G-[A-Z0-9]+$/.test(measurementId)
        || location.protocol !== 'https:'
        || !productionHosts.includes(location.hostname)) return;

    const storageKey = 'alimofrad.analytics-consent.v1';
    const preferenceLifetime = 180 * 24 * 60 * 60 * 1000;
    const disableKey = `ga-disable-${measurementId}`;
    const preferenceButtons = [...document.querySelectorAll('[data-analytics-preferences]')];
    let started = false;
    let returnFocus = null;

    function readPreference() {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey));
            if (saved && ['accepted', 'declined'].includes(saved.choice)
                && Number.isFinite(saved.savedAt)
                && saved.savedAt <= Date.now()
                && Date.now() - saved.savedAt < preferenceLifetime) return saved.choice;
        } catch (_) { /* A visitor can still choose when browser storage is unavailable. */ }
        return null;
    }

    let preference = readPreference();
    window[disableKey] = preference !== 'accepted';

    function clearAnalyticsCookies() {
        for (const cookie of document.cookie.split(';')) {
            const name = cookie.trim().split('=')[0];
            if (name !== '_ga' && !name.startsWith('_ga_')) continue;
            for (const domain of ['', location.hostname, 'alimofrad.com']) {
                document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure${domain ? `; Domain=${domain}` : ''}`;
            }
        }
    }

    function startAnalytics() {
        if (started) return;
        started = true;
        window[disableKey] = false;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        // Basic consent mode: the Google tag is only downloaded after acceptance.
        window.gtag('consent', 'default', {
            analytics_storage: 'denied', ad_storage: 'denied',
            ad_user_data: 'denied', ad_personalization: 'denied'
        });
        window.gtag('consent', 'update', { analytics_storage: 'granted' });
        window.gtag('js', new Date());
        window.gtag('config', measurementId, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            cookie_domain: 'alimofrad.com',
            cookie_path: '/',
            cookie_expires: preferenceLifetime / 1000,
            cookie_flags: 'SameSite=Lax;Secure'
        });
        // GA4 enhanced measurement handles CV downloads and outbound links.
        const tag = document.createElement('script');
        tag.async = true;
        tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.append(tag);
    }

    const panel = document.createElement('section');
    panel.className = 'analytics-panel';
    panel.id = 'analytics-preferences';
    panel.setAttribute('aria-labelledby', 'analytics-heading');
    panel.hidden = true;
    panel.innerHTML = `
        <h2 id="analytics-heading">Optional analytics</h2>
        <p>May I use Google Analytics cookies to understand visits, approximate locations, and which pages and links are useful? <a href="privacy.html">Privacy details</a></p>
        <p class="analytics-status" hidden></p>
        <div class="analytics-actions">
            <button type="button" data-analytics-choice="accepted">Accept</button>
            <button type="button" data-analytics-choice="declined">Decline</button>
            <button type="button" class="analytics-close" hidden>Close</button>
        </div>`;
    document.body.append(panel);
    const status = panel.querySelector('.analytics-status');
    const closeButton = panel.querySelector('.analytics-close');

    function closePanel() {
        const restoreFocus = panel.contains(document.activeElement);
        panel.hidden = true;
        preferenceButtons.forEach(button => button.setAttribute('aria-expanded', 'false'));
        if (restoreFocus) (returnFocus || preferenceButtons[0])?.focus({ preventScroll: true });
        returnFocus = null;
    }

    function showPanel(opener) {
        returnFocus = opener || null;
        status.textContent = preference === 'accepted' ? 'Your current choice: accepted.' : 'Your current choice: declined.';
        status.hidden = !preference;
        closeButton.hidden = !opener;
        panel.hidden = false;
        preferenceButtons.forEach(button => button.setAttribute('aria-expanded', 'true'));
        if (opener) panel.querySelector('[data-analytics-choice]').focus();
    }

    for (const button of preferenceButtons) {
        button.hidden = false;
        button.setAttribute('aria-controls', panel.id);
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', () => showPanel(button));
    }
    closeButton.addEventListener('click', closePanel);
    panel.addEventListener('keydown', event => {
        if (event.key === 'Escape' && returnFocus) closePanel();
    });
    panel.addEventListener('click', event => {
        const choice = event.target.closest('[data-analytics-choice]')?.dataset.analyticsChoice;
        if (!choice) return;
        preference = choice;
        try {
            localStorage.setItem(storageKey, JSON.stringify({ choice, savedAt: Date.now() }));
        } catch (_) { /* The choice applies to this page when storage is unavailable. */ }
        closePanel();
        if (choice === 'accepted') {
            startAnalytics();
        } else {
            window[disableKey] = true;
            clearAnalyticsCookies();
            // Unload an already-running tag without sending a consent-update ping.
            if (started) location.reload();
        }
    });

    // Apply a changed choice in any other open tab, including withdrawal.
    window.addEventListener('storage', event => {
        if (event.key !== storageKey && event.key !== null) return;
        preference = readPreference();
        if (preference === 'accepted') {
            closePanel();
            startAnalytics();
        } else {
            window[disableKey] = true;
            clearAnalyticsCookies();
            if (started) location.reload();
            else if (preference) closePanel();
            else showPanel();
        }
    });

    if (preference === 'accepted') startAnalytics();
    else {
        clearAnalyticsCookies();
        if (!preference) showPanel();
    }
})();
