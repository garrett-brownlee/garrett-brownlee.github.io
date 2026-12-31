(function () {
    var catalog = window.COURSE_CATALOG;

    if (!catalog) {
        throw new Error('Course catalog did not load before the course overview.');
    }

    function encodePath(path) {
        return path.split('/').map(encodeURIComponent).join('/');
    }

    function createFileLink(file) {
        var row = document.createElement('div');
        row.className = 'module-item';

        var left = document.createElement('div');
        left.className = 'item-left';

        var icon = document.createElement('span');
        icon.textContent = '📄';

        var link = document.createElement('a');
        link.className = 'item-title-link';
        link.href = '../' + encodePath(file.path);
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = file.name;

        var meta = document.createElement('span');
        meta.className = 'item-meta';
        meta.textContent = file.path.split('.').pop().toUpperCase();

        left.appendChild(icon);
        left.appendChild(link);
        row.appendChild(left);
        row.appendChild(meta);
        return row;
    }

    function showCourse(course) {
        var title = document.getElementById('course-title');
        var meta = document.getElementById('course-meta');
        var materials = document.getElementById('course-materials');
        var search = document.getElementById('course-filter');

        document.title = 'Canvas Portfolio - ' + course.code;
        title.textContent = course.code + ' — Course Archive';
        meta.textContent = course.term;

        var groups = [];
        course.files.forEach(function (file) {
            var group = groups.find(function (item) { return item.name === file.group; });
            if (!group) {
                group = { name: file.group, files: [] };
                groups.push(group);
            }
            group.files.push(file);
        });

        groups.forEach(function (group) {
            var card = document.createElement('section');
            card.className = 'canvas-module-card';

            var heading = document.createElement('h2');
            heading.className = 'module-header';
            heading.textContent = group.name + ' (' + group.files.length + ')';
            card.appendChild(heading);

            group.files.forEach(function (file) {
                card.appendChild(createFileLink(file));
            });

            materials.appendChild(card);
        });

        search.addEventListener('input', function () {
            var query = search.value.toLowerCase();
            materials.querySelectorAll('.canvas-module-card').forEach(function (card) {
                var visible = false;
                card.querySelectorAll('.module-item').forEach(function (row) {
                    var match = row.textContent.toLowerCase().includes(query);
                    row.classList.toggle('hidden', !match);
                    visible = visible || match;
                });
                card.classList.toggle('hidden', !visible);
            });
        });
    }

    var courseId = new URLSearchParams(window.location.search).get('course');
    var coursePage = document.getElementById('course-materials');

    if (coursePage) {
        var course = catalog.find(function (item) { return item.id === courseId; });
        if (!course) {
            document.getElementById('course-title').textContent = 'Course not found';
            document.getElementById('course-meta').textContent = 'Choose a course from the navigation to browse its archive.';
            document.getElementById('course-filter').hidden = true;
        } else {
            showCourse(course);
        }
    }

    var courseCatalog = document.getElementById('course-catalog');
    if (courseCatalog) {
        var courseHistory = window.COURSE_HISTORY;
        if (!courseHistory) {
            throw new Error('Course history did not load before the course overview.');
        }

        courseHistory.forEach(function (termGroup) {
            var card = document.createElement('section');
            card.className = 'canvas-module-card';

            var heading = document.createElement('h2');
            heading.className = 'module-header';
            heading.textContent = termGroup.term;
            card.appendChild(heading);

            termGroup.courses.forEach(function (course) {
                var row = document.createElement('div');
                row.className = 'module-item';

                var left = document.createElement('div');
                left.className = 'item-left';

                var icon = document.createElement('span');
                icon.textContent = course.archiveId ? '📘' : '📄';
                icon.setAttribute('aria-hidden', 'true');

                var archivedCourse = course.archiveId && catalog.find(function (item) {
                    return item.id === course.archiveId && item.files.length > 0;
                });
                var courseLabel;
                if (archivedCourse) {
                    courseLabel = document.createElement('a');
                    courseLabel.className = 'item-title-link';
                    courseLabel.href = archivedCourse.homePage || ('education/course.html?course=' + encodeURIComponent(archivedCourse.id));
                    courseLabel.textContent = course.code + ' — ' + course.name;
                    courseLabel.setAttribute('aria-label', course.code + ', ' + course.name + ', course archive available');
                } else {
                    courseLabel = document.createElement('span');
                    courseLabel.className = 'course-unavailable';
                    courseLabel.textContent = course.code + ' — ' + course.name;
                }

                left.appendChild(icon);
                left.appendChild(courseLabel);
                row.appendChild(left);
                var status = document.createElement('span');
                status.className = archivedCourse ? 'course-status course-status-available' : 'course-status';
                status.textContent = archivedCourse ? 'Archive available' : 'Materials not yet added';
                row.appendChild(status);
                card.appendChild(row);
            });

            courseCatalog.appendChild(card);
        });
    }
})();
