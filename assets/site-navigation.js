(function () {
    var globalNav = document.querySelector('.canvas-global-nav[data-section]');
    var courseNav = document.querySelector('.course-nav[data-base-path]');

    if (!window.COURSE_CATALOG) {
        throw new Error('Course catalog did not load before site navigation.');
    }

    if (!globalNav || !courseNav) {
        throw new Error('The shared navigation containers are missing from this page.');
    }

    var basePath = courseNav.dataset.basePath;
    var activeSection = globalNav.dataset.section;
    var activeCourse = courseNav.dataset.currentCourse || new URLSearchParams(window.location.search).get('course');
    var sections = [
        { id: 'home', label: 'Home', icon: '🏠', path: 'index.html' },
        { id: 'courses', label: 'Courses', icon: '📖', path: 'courses.html' },
        { id: 'syllabus', label: 'Syllabus', icon: '📋', path: 'syllabus.html' },
        { id: 'experience', label: 'Experience', icon: '🔬', path: 'experience.html' },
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

    var title = document.createElement('div');
    title.className = 'course-title-header';
    title.textContent = 'Undergraduate Courses';
    courseNav.appendChild(title);

    var terms = [];
    window.COURSE_CATALOG.forEach(function (course) {
        if (terms.indexOf(course.term) === -1) {
            terms.push(course.term);
        }
    });

    terms.forEach(function (term) {
        var section = document.createElement('section');
        section.className = 'course-nav-section';

        var heading = document.createElement('h2');
        heading.className = 'course-nav-heading';
        heading.textContent = term;
        section.appendChild(heading);

        window.COURSE_CATALOG.filter(function (course) {
            return course.term === term;
        }).forEach(function (course) {
            var link = document.createElement('a');
            link.className = 'course-nav-link';
            link.textContent = course.code;
            link.href = basePath + (course.homePage || ('education/course.html?course=' + encodeURIComponent(course.id)));

            if (course.id === activeCourse) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }

            section.appendChild(link);
        });

        courseNav.appendChild(section);
    });
})();
