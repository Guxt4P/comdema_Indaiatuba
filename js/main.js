// --- Router Logic ---
var comdemaRouter = {
    openArticle: (dataSourceName, id, backTo) => {
        const dataMap = {
            'comunicacaoData': comunicacaoData,
            'educacaoData': educacaoData,
            'arvoresData': arvoresData,
            'eventosData': eventosData,
            'sobreData': [sobreData]
        };
        const dataSource = dataMap[dataSourceName];
        if (!dataSource) return;
        
        const article = dataSource.find(a => a.id === id);
        if (article) {
            state.selectedArticle = article;
            state._articleBackTo = backTo;
            state.currentView = 'article-detail';
            comdemaRouter.render();
            comdemaRouter.updateNav();
            document.getElementById('app-content').scrollTo(0, 0);
        }
    },

    navigate: (view) => {
        state.currentView = view;
        comdemaRouter.render();
        comdemaRouter.updateNav();
        window.scrollTo(0, 0);
    },

    render: () => {
        const contentArea = document.getElementById('app-content');
        const floatingBtn = document.getElementById('floating-opinion');

        if (state.currentView === 'home') {
            floatingBtn.classList.remove('hidden');
        } else {
            floatingBtn.classList.add('hidden');
        }

        switch (state.currentView) {
            case 'home':
                contentArea.innerHTML = renderHome();
                break;
            case 'denuncia':
                contentArea.innerHTML = renderDenuncia();
                comdemaRouter.updateDenunciaButton();
                break;
            case 'voluntario':
                contentArea.innerHTML = renderVoluntario();
                break;
            case 'comunicacao':
                contentArea.innerHTML = renderContentList("Comunicação",
                    comunicacaoData.map(a => ({
                        title: a.title, desc: a.intro, tag: a.tag, date: a.date, image: a.banner,
                        onClick: `comdemaRouter.openArticle('comunicacaoData', '${a.id}', 'comunicacao')`
                    })), "#2563eb");
                break;
            case 'educacao':
                contentArea.innerHTML = renderContentList("Educação Ambiental",
                    educacaoData.map(a => ({
                        title: a.title, desc: a.intro, tag: a.tag, date: a.date, image: a.banner,
                        onClick: `comdemaRouter.openArticle('educacaoData', '${a.id}', 'educacao')`
                    })), "#059669");
                break;
            case 'arvores':
                contentArea.innerHTML = renderContentList("Árvores e Pragas",
                    arvoresData.map(a => ({
                        title: a.title, desc: a.intro, tag: a.tag, date: a.date, image: a.banner,
                        onClick: `comdemaRouter.openArticle('arvoresData', '${a.id}', 'arvores')`
                    })), "#d97706");
                break;
            case 'eventos':
                contentArea.innerHTML = renderContentList("Eventos Eco",
                    eventosData.map(a => ({
                        title: a.title, desc: a.intro, tag: a.tag, date: a.date, image: a.banner,
                        onClick: `comdemaRouter.openArticle('eventosData', '${a.id}', 'eventos')`
                    })), "#7c3aed");
                break;
            case 'article-detail':
                if (state.selectedArticle) {
                    contentArea.innerHTML = renderArticleDetail(state.selectedArticle, state._articleBackTo || 'home');
                }
                break;
            case 'voluntario-success':
                contentArea.innerHTML = renderVoluntario(true);
                break;
        }

        // Re-initialize icons
        try {
            lucide.createIcons();
        } catch (e) {
            console.warn("Lucide not loaded yet");
        }
    },

    updateNav: () => {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            const id = item.id.replace('nav-', '');
            const iconDiv = item.querySelector('div');
            if (id === state.currentView) {
                item.classList.add('text-blue-600', 'scale-110', 'active');
                item.classList.remove('text-gray-400');
                if (iconDiv) iconDiv.classList.add('bg-blue-50');
            } else {
                item.classList.remove('text-blue-600', 'scale-110', 'active');
                item.classList.add('text-gray-400');
                if (iconDiv) iconDiv.classList.remove('bg-blue-50');
            }
        });

        // Special case for Alerta button
        const alertaBtn = document.getElementById('nav-denuncia');
        if (alertaBtn) {
            if (state.currentView === 'denuncia') {
                alertaBtn.classList.add('bg-red-700', 'ring-4', 'ring-red-50');
                alertaBtn.classList.remove('bg-red-600');
            } else {
                alertaBtn.classList.remove('bg-red-700', 'ring-4', 'ring-red-50');
                alertaBtn.classList.add('bg-red-600');
            }
        }
    },

    updateDenunciaButton: () => {
        const btn = document.getElementById('btn-enviar-denuncia');
        if (!btn) return;
        const isValid = state.forms.denuncia.descricao && state.forms.denuncia.local;
        if (isValid) {
            btn.classList.remove('bg-gray-200', 'cursor-not-allowed', 'shadow-none');
            btn.classList.add('bg-red-600', 'hover:bg-red-700', 'shadow-red-200', 'active:scale-95');
        } else {
            btn.classList.add('bg-gray-200', 'cursor-not-allowed', 'shadow-none');
            btn.classList.remove('bg-red-600', 'hover:bg-red-700', 'shadow-red-200', 'active:scale-95');
        }
    },

    submitVoluntario: () => {
        state.currentView = 'voluntario-success';
        comdemaRouter.render();
        comdemaRouter.updateNav();
        window.scrollTo(0, 0);
    },

    postDenuncia: () => {
        if (!state.forms.denuncia.descricao || !state.forms.denuncia.local) return;
        state.modalStep = 1;
        ui.showPriorityModal();
    },

    toggleIdentidade: () => {
        state.forms.denuncia._showNome = !state.forms.denuncia._showNome;
        const campo = document.getElementById('campo-identidade');
        const btnLabel = document.getElementById('btn-toggle-identidade');
        const anonLabel = campo ? campo.nextElementSibling : null;
        if (campo) campo.classList.toggle('hidden');
        if (anonLabel) anonLabel.classList.toggle('hidden');
        if (btnLabel) btnLabel.textContent = state.forms.denuncia._showNome ? 'OCULTAR' : 'IDENTIFICAR-ME';
        lucide.createIcons();
    },

    completeDenuncia: () => {
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;

        const item = {
            id: Date.now(),
            user: state.forms.denuncia.nome && state.forms.denuncia.nome.trim() !== '' 
                ? state.forms.denuncia.nome.trim() 
                : 'Anônimo',
            local: state.forms.denuncia.local,
            categoria: state.forms.denuncia.categoria || 'Outros',
            descricao: state.forms.denuncia.descricao,
            likes: 0,
            comments: 0,
            status: 'Recebido',
            date: formattedDate,
            image: null 
        };
        state.denuncias.unshift(item);
        state.forms.denuncia = { local: '', categoria: '', descricao: '', nome: '', _showNome: false, image: null };
        ui.closePriorityModal();
        comdemaRouter.render();
    },

    handleLike: (id) => {
        const index = state.denuncias.findIndex(d => d.id === id);
        if (index !== -1) {
            state.denuncias[index].likes++;
            comdemaRouter.render();
        }
    },

    handleShare: () => {
        ui.showToast('Link de compartilhamento copiado!');
    },

    submitVoluntario: () => {
        state.currentView = 'voluntario-success';
        comdemaRouter.render();
        comdemaRouter.updateNav();
        window.scrollTo(0, 0);
    }
};

// --- UI Logic ---
var ui = {
    showToast: (message) => {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    },
    toggleMenu: () => {
        const drawer = document.getElementById('menu-drawer');
        const overlay = document.getElementById('menu-overlay');
        if (!drawer || !overlay) return;
        const isOpen = drawer.classList.contains('open');

        if (isOpen) {
            drawer.classList.remove('open');
            overlay.classList.remove('open');
        } else {
            drawer.classList.add('open');
            overlay.classList.add('open');
            lucide.createIcons(); 
        }
    },

    showPriorityModal: () => {
        const overlay = document.getElementById('priority-overlay');
        if (!overlay) return;
        overlay.classList.add('open');
        overlay.classList.remove('hidden');
        ui.renderPriorityStep();
    },

    closePriorityModal: () => {
        const overlay = document.getElementById('priority-overlay');
        if (!overlay) return;
        overlay.classList.remove('open');
        overlay.classList.add('hidden');
        state.modalStep = 0;
    },

    nextModalStep: () => {
        state.modalStep++;
        if (state.modalStep > 4) {
            comdemaRouter.completeDenuncia();
        } else {
            ui.renderPriorityStep();
        }
    },

    renderPriorityStep: () => {
        const container = document.getElementById('priority-modal-content');
        if (!container) return;
        let html = '';

        switch(state.modalStep) {
            case 1:
                html = `
                    <div class="p-8 text-center priority-step-enter">
                        <div class="w-20 h-20 bg-amber-100 text-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-6 priority-icon-pulse">
                            <i data-lucide="alert-circle" size="40"></i>
                        </div>
                        <h3 class="text-2xl font-black text-gray-900 mb-4 tracking-tighter">Atenção à Prioridade!</h3>
                        <p class="text-gray-500 text-sm leading-relaxed mb-8">O COMDEMA recebe centenas de alertas. Para garantir que o seu seja visto rápido, ele precisa de <strong>relevância social</strong>.</p>
                        <button onclick="ui.nextModalStep()" class="w-full bg-gray-900 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-gray-800 transition-all">ENTENDI, E AGORA?</button>
                    </div>
                `;
                break;
            case 2:
                html = `
                    <div class="p-8 text-center priority-step-enter">
                        <div class="w-20 h-20 bg-red-100 text-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <i data-lucide="thumbs-up" size="40"></i>
                        </div>
                        <h3 class="text-2xl font-black text-gray-900 mb-4 tracking-tighter">O Poder dos Apoios</h3>
                        <p class="text-gray-500 text-sm leading-relaxed mb-8">Quanto mais <strong>Likes (Apoios)</strong> sua denúncia recebe, mais alta ela sobe na nossa lista de prioridades de fiscalização!</p>
                        <button onclick="ui.nextModalStep()" class="w-full bg-red-600 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-red-700 transition-all">COMO CONSIGO LIKES?</button>
                    </div>
                `;
                break;
            case 3:
                html = `
                    <div class="p-8 text-center priority-step-enter">
                        <div class="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <i data-lucide="share-2" size="40"></i>
                        </div>
                        <h3 class="text-2xl font-black text-gray-900 mb-4 tracking-tighter">Compartilhe!</h3>
                        <p class="text-gray-500 text-sm leading-relaxed mb-8">Após enviar, use o botão de compartilhar para que outros vizinhos apoiem sua causa. <strong>Unidos somos mais fortes!</strong></p>
                        <button onclick="ui.nextModalStep()" class="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-blue-700 transition-all">MAS LIKES SÃO TUDO?</button>
                    </div>
                `;
                break;
            case 4:
                html = `
                    <div class="p-8 text-center priority-step-enter">
                        <div class="w-20 h-20 bg-purple-100 text-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <i data-lucide="scale" size="40"></i>
                        </div>
                        <h3 class="text-2xl font-black text-gray-900 mb-4 tracking-tighter">Nem Sempre...</h3>
                        <p class="text-gray-500 text-sm leading-relaxed mb-8">Likes <strong>sobem sua denúncia na fila</strong>, mas casos de <strong>alta gravidade</strong> — como queimadas ou poluição de rios — podem ser priorizados pelo conselho independente dos apoios.</p>
                        <button onclick="ui.nextModalStep()" class="w-full bg-green-600 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-green-700 transition-all">ENVIAR DENÚNCIA AGORA</button>
                    </div>
                `;
                break;
        }

        container.innerHTML = html;
        lucide.createIcons();
    }
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    comdemaRouter.navigate('home');
});
