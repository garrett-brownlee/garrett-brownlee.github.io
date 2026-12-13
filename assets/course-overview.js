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
        var terms = [];
        catalog.forEach(function (item) {
            if (terms.indexOf(item.term) === -1) {
                terms.push(item.term);
            }
        });

        terms.forEach(function (term) {
            var card = document.createElement('section');
            card.className = 'canvas-module-card';

            var heading = document.createElement('h2');
            heading.className = 'module-header';
            heading.textContent = term;
            card.appendChild(heading);

            catalog.filter(function (item) {
                return item.term === term;
            }).forEach(function (item) {
                var row = document.createElement('div');
                row.className = 'module-item';

                var left = document.createElement('div');
                left.className = 'item-left';

                var icon = document.createElement('span');
                icon.textContent = '📘';

                var link = document.createElement('a');
                link.className = 'item-title-link';
                link.href = item.homePage || ('education/course.html?course=' + encodeURIComponent(item.id));
                link.textContent = item.code;

                left.appendChild(icon);
                left.appendChild(link);
                row.appendChild(left);
                row.appendChild(document.createTextNode('Course home'));
                card.appendChild(row);
            });

            courseCatalog.appendChild(card);
        });
    }
})();
