(function() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        var name = form.querySelector('[name="name"]').value.trim();
        var email = form.querySelector('[name="email"]').value.trim();
        var phone = form.querySelector('[name="phone"]').value.trim();
        var company = form.querySelector('[name="company"]').value.trim();
        var message = form.querySelector('[name="message"]').value.trim();

        var successEl = document.getElementById('form-success');
        var errorEl = document.getElementById('form-error');
        successEl.style.display = 'none';
        errorEl.style.display = 'none';

        if (!name || !email || !phone) {
            errorEl.style.display = 'block';
            return;
        }

        var lead = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            company: company,
            message: message,
            timestamp: new Date().toISOString()
        };

        var leads = JSON.parse(localStorage.getItem('wenzile_leads') || '[]');
        leads.push(lead);
        localStorage.setItem('wenzile_leads', JSON.stringify(leads));

        successEl.style.display = 'block';
        form.reset();

        setTimeout(function() {
            successEl.style.display = 'none';
        }, 5000);
    });
})();
