/* Cookie-free analytics: no banners, controls, or public reports. */
(() => {
    const websiteId = 'd25ed049-bad9-46ee-a848-a6eca162bd54';
    const hosts = ['alimofrad.com', 'www.alimofrad.com'];
    // Keep previews and browsers requesting no tracking out of the reports.
    if (location.protocol !== 'https:' || !hosts.includes(location.hostname)
        || navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;

    document.querySelectorAll('a[href="CV.pdf"]').forEach(link => {
        link.dataset.umamiEvent = 'CV download';
    });
    document.querySelectorAll('.paper-links a[href^="https://"]').forEach(link => {
        link.dataset.umamiEvent = 'Paper link';
        link.dataset.umamiEventPaper = link.closest('.paper')?.querySelector('h3')?.textContent.trim() || '';
        link.dataset.umamiEventUrl = link.href;
    });

    const tracker = document.createElement('script');
    tracker.defer = true;
    tracker.src = 'https://cloud.umami.is/script.js';
    tracker.dataset.websiteId = websiteId;
    tracker.dataset.domains = hosts.join(',');
    tracker.dataset.doNotTrack = 'true';
    tracker.dataset.excludeSearch = 'true';
    tracker.dataset.excludeHash = 'true';
    document.head.append(tracker);
})();
