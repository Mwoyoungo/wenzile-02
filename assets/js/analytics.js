(function() {
    var SESSION_KEY = 'wenzile_session';
    var ANALYTICS_KEY = 'wenzile_analytics';
    var ACTIVE_KEY = 'wenzile_active_sessions';

    var sessionId = sessionStorage.getItem(SESSION_KEY);
    var isNewSession = !sessionId;

    if (isNewSession) {
        sessionId = 's_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
        sessionStorage.setItem(SESSION_KEY, sessionId);
    }

    var now = new Date();
    var visit = {
        sessionId: sessionId,
        timestamp: now.toISOString(),
        date: now.toISOString().split('T')[0],
        hour: now.getHours(),
        isNew: isNewSession
    };

    var analytics = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || '[]');
    analytics.push(visit);

    if (analytics.length > 5000) {
        analytics = analytics.slice(-5000);
    }
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics));

    function updateActive() {
        var active = JSON.parse(localStorage.getItem(ACTIVE_KEY) || '{}');
        active[sessionId] = Date.now();

        var cutoff = Date.now() - 5 * 60 * 1000;
        for (var key in active) {
            if (active[key] < cutoff) {
                delete active[key];
            }
        }
        localStorage.setItem(ACTIVE_KEY, JSON.stringify(active));
    }

    updateActive();
    setInterval(updateActive, 15000);

    var startTime = Date.now();
    window.addEventListener('beforeunload', function() {
        var duration = Math.round((Date.now() - startTime) / 1000);
        var durations = JSON.parse(localStorage.getItem('wenzile_durations') || '[]');
        durations.push({ sessionId: sessionId, duration: duration, timestamp: new Date().toISOString() });
        if (durations.length > 5000) {
            durations = durations.slice(-5000);
        }
        localStorage.setItem('wenzile_durations', JSON.stringify(durations));
    });
})();
