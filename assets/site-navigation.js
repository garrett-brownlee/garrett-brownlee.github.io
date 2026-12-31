(function () {
    var globalNav = document.querySelector('.canvas-global-nav[data-section]');

    if (!globalNav) {
        throw new Error('The global navigation container is missing from this page.');
    }

    var basePath = globalNav.dataset.basePath;
    var activeSection = globalNav.dataset.section;
    var sections = [
        { id: 'home', label: 'Home', icon: '🏠', path: 'index.html' },
        { id: 'courses', label: 'Courses', icon: '📖', path: 'courses.html' },
        { id: 'syllabus', label: 'Syllabus', icon: '📋', path: 'syllabus.html' },
        { id: 'experience', label: 'Experience', icon: '🔬', path: 'experience.html' },
        { id: 'resume', label: 'Résumé', icon: '📄', path: 'resume.html' },
        { id: 'education', label: 'Education', icon: '🎓', path: 'education.html' },
        { id: 'projects', label: 'Projects', icon: '🎥', path: 'projects.html' }
    ];

    var logo = document.createElement('div');
    logo.className = 'global-logo';
    logo.textContent = 'BU';
    logo.setAttribute('aria-label', 'Baylor University');
    globalNav.appendChild(logo);

    sections.forEach(function (section) {
        var link = document.createElement('a');
        link.className = 'global-nav-item';
        link.href = basePath + section.path;

        if (section.id === activeSection) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }

        var icon = document.createElement('span');
        icon.className = 'global-nav-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = section.icon;

        var label = document.createElement('span');
        label.textContent = section.label;

        link.appendChild(icon);
        link.appendChild(label);
        globalNav.appendChild(link);
    });
})();
