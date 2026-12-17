document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const brandLink = document.querySelector('.nav-brand');
    const views = document.querySelectorAll('.view');
    const workContainer = document.getElementById('work-feed-container');

    function switchView(viewId) {
        views.forEach(view => {
            if (view.id === `view-${viewId}`) {
                view.classList.remove('hidden');
                view.classList.add('block');
            } else {
                view.classList.remove('block');
                view.classList.add('hidden');
            }
        });

        navItems.forEach(item => {
            const icon = item.querySelector('.material-symbols-outlined');
            const isActive = item.dataset.view === viewId;
            if (isActive) {
                item.classList.add('text-primary');
                item.classList.remove('text-white/30', 'text-white/40');
                if (icon) icon.classList.add('fill-1');
            } else {
                item.classList.remove('text-primary');
                if (icon) {
                    item.classList.add('text-white/30');
                    icon.classList.remove('fill-1');
                } else {
                    item.classList.add('text-white/40');
                }
            }
        });

        window.scrollTo(0, 0);
        if (workContainer) workContainer.scrollTop = 0;
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(item.dataset.view);
        });
    });

    if (brandLink) {
        brandLink.addEventListener('click', (e) => {
            e.preventDefault();
            switchView('home');
        });
    }

    function loadProjects() {
        try {
            renderFeatured(PROJECTS_DATA.featured);
            renderWork(PROJECTS_DATA.work);
        } catch (error) {
            console.error('Error loading projects:', error);
        }
    }

    function renderFeatured(projects) {
        const container = document.getElementById('featured-projects-container');
        if (!container) return;

        container.innerHTML = projects.map(project => `
            <a href="${encodeURI(project.link)}"
                class="min-w-[85%] sm:min-w-[55%] md:min-w-0 snap-center group relative aspect-[4/5] md:aspect-video overflow-hidden bg-white/5 border-r border-b border-white/10 hover:border-primary/50 transition-colors block">
                <img alt="${project.title}"
                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="${encodeURI(project.thumbnail)}" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>
                <div
                    class="hidden md:flex absolute top-4 right-4 size-9 rounded-full bg-black/50 backdrop-blur-md border border-white/15 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span class="material-symbols-outlined text-white text-lg">play_arrow</span>
                </div>
                <div class="absolute bottom-0 left-0 p-5 w-full">
                    <span class="text-[9px] font-bold uppercase tracking-widest text-primary mb-1 block">${project.category} • ${project.year}</span>
                    <h3 class="text-xl md:text-lg font-bold text-white tracking-tight">${project.title}</h3>
                </div>
            </a>
        `).join('');
    }

    function renderWork(projects) {
        if (!workContainer) return;

        workContainer.innerHTML = projects.map(project => `
            <section
                class="snap-start h-screen w-full relative md:h-auto md:aspect-video md:overflow-hidden md:border-r md:border-b md:border-white/10 md:hover:border-primary/50 md:bg-white/5 md:transition-colors group">
                <img class="w-full h-full object-cover md:transition-transform md:duration-500 md:group-hover:scale-105"
                    src="${encodeURI(project.thumbnail)}" alt="${project.title}">
                <div
                    class="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent flex flex-col justify-end px-6 pb-32 md:p-5">
                    <span class="text-primary font-bold text-[10px] uppercase tracking-widest mb-1.5">${project.category} • ${project.year}</span>
                    <h2 class="text-3xl md:text-lg font-extrabold mb-4 md:mb-3 leading-tight">${project.title}</h2>
                    <a class="bg-primary text-background-dark py-4 md:py-2 md:px-4 md:w-fit rounded-xl md:rounded-lg font-extrabold text-center md:text-xs block hover:brightness-110 active:scale-95 transition-all"
                        href="${encodeURI(project.link)}">Ver proyecto</a>
                </div>
            </section>
        `).join('');
    }

    loadProjects();
});
