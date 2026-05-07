// --- Renderizador Genérico de Artigo ---
var renderArticleDetail = (article, backTo) => {
    return `
        <div class="min-h-screen bg-gray-50 pb-32 animate-fade-in">
            <div class="bg-white/80 backdrop-blur-md p-4 flex items-center gap-4 border-b sticky top-0 z-40">
                <button onclick="comdemaRouter.navigate('${backTo}')" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <i data-lucide="arrow-left" size="20"></i>
                </button>
                <div>
                    <span class="text-[10px] font-black uppercase tracking-wider" style="color: ${article.color}">${article.tag}</span>
                    <h2 class="text-lg font-black text-gray-800 tracking-tight leading-tight">${article.title}</h2>
                </div>
            </div>

            <div class="w-full h-52 overflow-hidden relative">
                <img src="${article.banner}" class="w-full h-full object-cover" alt="${article.title}" onerror="this.parentElement.style.display='none'">
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div class="absolute bottom-4 left-4">
                    <span class="text-[10px] font-black text-white/70 uppercase tracking-widest">${article.date}</span>
                </div>
            </div>

            <div class="p-4 max-w-2xl mx-auto space-y-4">
                <div class="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm">
                    <p class="text-gray-600 text-sm leading-relaxed font-medium italic border-l-4 pl-4" style="border-color: ${article.color}">
                        "${article.intro}"
                    </p>
                </div>

                ${article.sections.map((sec) => `
                    <div class="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style="background-color: ${article.color}18">
                                <i data-lucide="${sec.icon}" size="20" style="color: ${article.color}"></i>
                            </div>
                            <h3 class="font-black text-gray-800 text-base leading-tight">${sec.title}</h3>
                        </div>
                        <p class="text-sm text-gray-500 leading-relaxed font-medium">${sec.body}</p>
                    </div>
                `).join('')}

                <div class="rounded-[2rem] p-6 text-white shadow-xl" style="background: linear-gradient(135deg, ${article.color}ee, ${article.color}99)">
                    <div class="flex items-center gap-3 mb-3">
                        <i data-lucide="megaphone" size="20"></i>
                        <span class="font-black text-sm uppercase tracking-wider">Quer ajudar?</span>
                    </div>
                    <p class="text-white/80 text-xs leading-relaxed mb-4">Use o portal para alertar o COMDEMA ou se voluntarie para atuar diretamente na proteção ambiental de Indaiatuba.</p>
                    <button onclick="comdemaRouter.navigate('denuncia')" class="w-full bg-white/20 hover:bg-white/30 border border-white/30 text-white font-black py-3 rounded-2xl text-sm transition-all active:scale-95">
                        FAZER DENÚNCIA
                    </button>
                </div>
            </div>
        </div>
    `;
};

var renderCard = (icon, title, color, onClick) => {
    return `
        <button 
            onclick="${onClick}"
            class="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-3 hover:shadow-md transition-all active:scale-95 text-center h-32 group"
            style="border-bottom: 4px solid ${color}"
        >
            <div class="p-2.5 rounded-2xl transition-transform group-hover:scale-110" style="background-color: ${color}10">
                <i data-lucide="${icon}" size="32" style="color: ${color}"></i>
            </div>
            <span class="text-sm font-bold text-gray-700 leading-tight tracking-tight">${title}</span>
        </button>
    `;
};

var renderHome = () => {
    return `
        <div class="p-4 animate-slide-in pb-10">
            <div class="mb-6 px-2">
                <p class="text-sm font-bold text-blue-600/60 uppercase tracking-widest mb-1">Indaiatuba sustentável</p>
                <h1 class="text-3xl font-light text-gray-900 leading-tight">Olá, <span class="font-bold">Cidadão</span></h1>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                ${renderCard('megaphone', 'Denunciar', '#e11d48', "comdemaRouter.navigate('denuncia')")}
                ${renderCard('newspaper', 'Comunicação', '#2563eb', "comdemaRouter.navigate('comunicacao')")}
                ${renderCard('graduation-cap', 'Educação Ambiental', '#059669', "comdemaRouter.navigate('educacao')")}
                ${renderCard('tree-deciduous', 'Árvores e Pragas', '#d97706', "comdemaRouter.navigate('arvores')")}
                ${renderCard('calendar', 'Eventos', '#7c3aed', "comdemaRouter.navigate('eventos')")}
                ${renderCard('users', 'Ser Voluntário', '#0891b2', "comdemaRouter.navigate('voluntario')")}
            </div>

            <div class="bg-gradient-to-br from-green-50 to-white rounded-3xl border border-green-100 overflow-hidden shadow-sm relative group">
                <div class="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <i data-lucide="tree-deciduous" size="100"></i>
                </div>
                <div class="bg-green-600 px-4 py-1.5 text-white inline-block rounded-br-2xl shadow-sm">
                    <span class="font-black uppercase text-[10px] tracking-widest">Destaque do Mês</span>
                </div>
                <div class="p-5">
                    <h3 class="text-xl font-black text-gray-800 mb-2">Plantio no Parque Ecológico</h3>
                    <p class="text-sm text-gray-500 mb-6 leading-relaxed">Junte-se ao COMDEMA para o maior mutirão de reflorestamento urbano da história de Indaiatuba.</p>
                    <button onclick="comdemaRouter.navigate('eventos')" class="w-full bg-white border border-gray-200 rounded-2xl p-4 flex justify-between items-center hover:bg-gray-50 transition-colors shadow-sm">
                        <span class="font-bold text-gray-700">Ver cronograma completo</span>
                        <i data-lucide="chevron-right" size="20" class="text-green-600"></i>
                    </button>
                </div>
            </div>

            <!-- Footer Section -->
            <div class="mt-12 pt-8 border-t border-gray-100 pb-20">
                <div class="flex items-center gap-3 mb-6">
                    <div class="h-8 w-8 bg-blue-950 rounded-lg flex items-center justify-center">
                        <i data-lucide="info" size="16" class="text-white"></i>
                    </div>
                    <h3 class="font-black text-gray-800 uppercase text-xs tracking-[0.2em]">Quem somos</h3>
                </div>
                
                <p class="text-sm text-gray-500 leading-relaxed mb-6">
                    O <strong>COMDEMA</strong> (Conselho Municipal de Defesa do Meio Ambiente) é um órgão consultivo e deliberativo que assessora a Prefeitura de Indaiatuba em questões ambientais. Nosso papel é garantir que o desenvolvimento da nossa cidade ocorra em harmonia com a natureza.
                </p>

                <div class="bg-gray-50 rounded-[2rem] p-6 space-y-4 border border-gray-100">
                    <div class="flex items-center gap-4">
                        <div class="bg-white p-2.5 rounded-xl text-blue-600 shadow-sm border border-gray-100">
                            <i data-lucide="phone" size="18"></i>
                        </div>
                        <div>
                            <p class="text-[10px] font-black text-gray-400 uppercase">Telefone</p>
                            <p class="text-sm font-bold text-gray-700">(19) 3801-8830</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="bg-white p-2.5 rounded-xl text-red-600 shadow-sm border border-gray-100">
                            <i data-lucide="mail" size="18"></i>
                        </div>
                        <div>
                            <p class="text-[10px] font-black text-gray-400 uppercase">E-mail</p>
                            <p class="text-sm font-bold text-gray-700">meioambiente@indaiatuba.sp.gov.br</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="bg-white p-2.5 rounded-xl text-green-600 shadow-sm border border-gray-100">
                            <i data-lucide="map-pin" size="18"></i>
                        </div>
                        <div>
                            <p class="text-[10px] font-black text-gray-400 uppercase">Endereço</p>
                            <p class="text-sm font-bold text-gray-700">Av. Eng. Fábio Roberto Barnabé, 2800</p>
                        </div>
                    </div>
                </div>

                <div class="mt-8 flex justify-center gap-4 opacity-30">
                    <i data-lucide="facebook" size="20"></i>
                    <i data-lucide="instagram" size="20"></i>
                    <i data-lucide="twitter" size="20"></i>
                </div>
                <p class="text-center text-[10px] font-black text-gray-300 uppercase tracking-widest mt-6">Indaiatuba • SP • Brasil</p>
            </div>
        </div>
    `;
};

var renderDenuncia = () => {
    // Filter by search query
    const filteredDenuncias = state.denuncias.filter(d => 
        d.local.toLowerCase().includes(state.filters.denunciaSearch.toLowerCase()) ||
        d.categoria.toLowerCase().includes(state.filters.denunciaSearch.toLowerCase()) ||
        d.descricao.toLowerCase().includes(state.filters.denunciaSearch.toLowerCase())
    );
    
    const sortedDenuncias = [...filteredDenuncias].sort((a, b) => b.likes - a.likes);

    return `
        <div class="min-h-screen bg-gray-50 pb-32 animate-fade-in">
            <div class="bg-white/80 backdrop-blur-md p-4 flex items-center gap-4 border-b sticky top-0 z-40">
                <button onclick="comdemaRouter.navigate('home')" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <i data-lucide="arrow-left" size="20"></i>
                </button>
                <h2 class="text-xl font-black text-gray-800 tracking-tight">Voz do Cidadão</h2>
            </div>

            <div class="p-4 max-w-2xl mx-auto space-y-8">
                <!-- Formulário Novo -->
                <div class="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-red-100/40 border border-red-50 relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
                    
                    <h3 class="text-lg font-black text-gray-800 mb-6 flex items-center gap-2">
                        <i data-lucide="plus" class="text-red-600"></i> Nova Denúncia
                    </h3>

                    <div class="space-y-4 relative z-10">
                        <div class="flex gap-4">
                            <button class="bg-red-50 w-24 h-24 rounded-3xl flex flex-col items-center justify-center text-red-600 hover:bg-red-100 transition-colors shrink-0 border-2 border-dashed border-red-200 group">
                                <i data-lucide="camera" size="28" class="group-hover:scale-110 transition-transform"></i>
                                <span class="text-[10px] font-black mt-2">ANEXAR</span>
                            </button>
                            
                            <div class="flex-1 space-y-3">
                                <div class="relative group">
                                    <i data-lucide="map-pin" size="16" class="absolute left-3.5 top-3.5 text-gray-400 group-focus-within:text-red-500 transition-colors"></i>
                                    <input 
                                        id="input-local"
                                        type="text"
                                        placeholder="Onde está acontecendo?"
                                        class="w-full bg-gray-50 border border-gray-100 rounded-2xl p-3 pl-11 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-red-500/5 focus:border-red-200 transition-all"
                                        value="${state.forms.denuncia.local}"
                                        oninput="state.forms.denuncia.local = this.value; comdemaRouter.updateDenunciaButton();"
                                    />
                                </div>

                                <select 
                                    id="input-categoria"
                                    class="w-full bg-gray-50 border border-gray-100 rounded-2xl p-3 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-red-500/5 focus:border-red-200 transition-all appearance-none"
                                    onchange="state.forms.denuncia.categoria = this.value; comdemaRouter.updateDenunciaButton();"
                                >
                                    <option value="">Selecione o tipo de ocorrência</option>
                                    <option>Descarte Irregular de Lixo</option>
                                    <option>Queimadas Urbanas</option>
                                    <option>Poda ou Corte Drástico</option>
                                    <option>Maus tratos a Animais</option>
                                    <option>Poluição de Rios/Córregos</option>
                                    <option>Outros (Descreva abaixo)</option>
                                </select>
                            </div>
                        </div>

                        <textarea 
                            id="input-descricao"
                            placeholder="Descreva detalhes que ajudem a fiscalização..."
                            class="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm h-28 resize-none outline-none focus:bg-white focus:ring-4 focus:ring-red-500/5 focus:border-red-200 transition-all"
                            oninput="state.forms.denuncia.descricao = this.value; comdemaRouter.updateDenunciaButton();"
                        >${state.forms.denuncia.descricao}</textarea>

                        <div class="border border-gray-100 rounded-2xl overflow-hidden">
                            <div class="flex items-center justify-between p-3 bg-gray-50">
                                <div class="flex items-center gap-2">
                                    <i data-lucide="user" size="14" class="text-gray-400"></i>
                                    <span class="text-[11px] font-black text-gray-500 uppercase tracking-wider">Identificação</span>
                                    <span class="text-[10px] bg-gray-200 text-gray-400 px-2 py-0.5 rounded-full font-bold">Opcional</span>
                                </div>
                                <button 
                                    onclick="comdemaRouter.toggleIdentidade()"
                                    id="btn-toggle-identidade"
                                    class="text-[10px] font-black text-blue-600 hover:text-blue-800 transition-colors px-3 py-1 bg-blue-50 rounded-full hover:bg-blue-100"
                                >
                                    ${state.forms.denuncia._showNome ? 'OCULTAR' : 'IDENTIFICAR-ME'}
                                </button>
                            </div>
                            <div id="campo-identidade" class="${state.forms.denuncia._showNome ? '' : 'hidden'} p-3 bg-white">
                                <div class="relative group">
                                    <i data-lucide="user-check" size="14" class="absolute left-3.5 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors"></i>
                                    <input
                                        id="input-nome"
                                        type="text"
                                        placeholder="Seu nome (opcional)"
                                        value="${state.forms.denuncia.nome}"
                                        oninput="state.forms.denuncia.nome = this.value;"
                                        class="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 pl-9 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-200 transition-all"
                                    />
                                </div>
                                <p class="text-[10px] text-gray-400 mt-2 ml-1 font-medium">Se identificar pode dar mais credibilidade à sua denúncia.</p>
                            </div>
                            <div class="${state.forms.denuncia._showNome ? 'hidden' : ''} p-3 flex items-center gap-2 bg-white">
                                <i data-lucide="eye-off" size="14" class="text-gray-300"></i>
                                <span class="text-[11px] text-gray-400 font-medium">Será publicado como <strong>Anônimo</strong></span>
                            </div>
                        </div>

                        <button 
                            id="btn-enviar-denuncia"
                            onclick="comdemaRouter.postDenuncia()"
                            class="w-full py-4 rounded-[1.5rem] font-black text-white shadow-lg transition-all flex items-center justify-center gap-3 bg-gray-200 cursor-not-allowed shadow-none"
                        >
                            <i data-lucide="send" size="20"></i> ENVIAR PARA O CONSELHO
                        </button>
                    </div>
                </div>

                <!-- Listagem de Denúncias -->
                <div class="space-y-4">
                    <div class="flex items-center justify-between mb-2">
                        <h3 class="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Alertas Recentes</h3>
                    </div>

                    <!-- Barra de Pesquisa Integrada na Lista -->
                    <div class="relative group mb-6">
                        <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                            <i data-lucide="search" size="16" class="text-gray-400"></i>
                        </div>
                        <input 
                            type="text" 
                            placeholder="Buscar nos alertas..."
                            value="${state.filters.denunciaSearch}"
                            oninput="state.filters.denunciaSearch = this.value; comdemaRouter.render();"
                            class="w-full bg-white/50 border border-gray-200 rounded-2xl p-4 pl-12 text-sm outline-none focus:bg-white focus:ring-4 focus:ring-red-500/5 transition-all shadow-sm"
                        />
                    </div>
                    
                    <div class="space-y-6">
                        ${sortedDenuncias.map(d => `
                            <div class="bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                                ${d.image ? `
                                    <div class="w-full h-48 overflow-hidden relative">
                                        <img src="${d.image}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Evidência">
                                        <div class="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-black uppercase tracking-widest">
                                            Evidência Visual
                                        </div>
                                    </div>
                                ` : ''}
                                <div class="p-6">
                                    <div class="flex justify-between items-start mb-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center font-bold text-gray-400 border border-gray-100">
                                                ${d.user[0]}
                                            </div>
                                            <div>
                                                <p class="font-black text-gray-800 text-sm">${d.user}</p>
                                                <div class="flex items-center gap-1 text-[11px] text-gray-400 font-bold">
                                                    <i data-lucide="map-pin" size="10" class="text-red-400"></i> ${d.local}
                                                </div>
                                            </div>
                                        </div>
                                        <div class="flex flex-col items-end gap-1">
                                            <span class="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full uppercase border border-blue-100">
                                                ${d.status}
                                            </span>
                                            <span class="text-[9px] text-gray-400 font-bold">${d.date}</span>
                                        </div>
                                    </div>
                                    
                                    <div class="inline-block text-[10px] bg-red-50 text-red-600 font-black px-3 py-1 rounded-lg uppercase mb-4 tracking-wider">
                                        ${d.categoria}
                                    </div>
                                    
                                    <p class="text-gray-600 text-sm mb-6 leading-relaxed font-medium italic">"${d.descricao}"</p>
                                    
                                    <div class="flex items-center justify-between border-t border-gray-50 pt-4">
                                        <div class="flex items-center gap-2">
                                            <button 
                                                onclick="comdemaRouter.handleLike(${d.id})"
                                                class="flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-black transition-all ${d.likes > 20 ? 'bg-red-600 text-white shadow-lg shadow-red-100' : 'bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-600'}"
                                            >
                                                <i data-lucide="thumbs-up" size="16" class="${d.likes > 20 ? 'fill-white' : ''}"></i> 
                                                ${d.likes} ${d.likes === 1 ? 'Apoio' : 'Apoios'}
                                            </button>
                                            <button class="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 text-gray-500 text-[11px] font-black hover:bg-gray-100 transition-all">
                                                <i data-lucide="message-square" size="16"></i> ${d.comments}
                                            </button>
                                        </div>
                                        
                                        <button 
                                            onclick="comdemaRouter.handleShare()"
                                            class="p-3 text-gray-300 hover:text-green-600 hover:bg-green-50 rounded-full transition-all active:scale-90"
                                        >
                                            <i data-lucide="share-2" size="18"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
};

var renderVoluntario = (sent = false) => {
    if (sent) return `
        <div class="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center animate-zoom-in">
           <div class="w-24 h-24 bg-cyan-100 text-cyan-600 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-xl shadow-cyan-100 animate-bounce">
             <i data-lucide="users" size="48"></i>
           </div>
           <h2 class="text-3xl font-black text-gray-900 mb-4 tracking-tighter">Bem-vindo à Equipe!</h2>
           <p class="text-gray-500 mb-10 leading-relaxed font-medium">Sua vontade de ajudar Indaiatuba nos move. O conselho COMDEMA analisará seu perfil e chamará você pelo WhatsApp em até 48h.</p>
           <button onclick="comdemaRouter.navigate('home')" class="bg-cyan-600 text-white font-black px-10 py-4 rounded-3xl shadow-xl shadow-cyan-100 hover:bg-cyan-700 active:scale-95 transition-all">VOLTAR AO PORTAL</button>
        </div>
    `;

    return `
        <div class="min-h-screen bg-gray-50 pb-24 animate-fade-in">
            <div class="bg-white/80 backdrop-blur-md p-4 flex items-center gap-4 border-b sticky top-0 z-40">
                <button onclick="comdemaRouter.navigate('home')" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <i data-lucide="arrow-left" size="20"></i>
                </button>
                <h2 class="text-xl font-black text-gray-800 tracking-tight">Membro Voluntário</h2>
            </div>
            <div class="p-6 max-w-md mx-auto">
                <div class="bg-white p-8 rounded-[3rem] shadow-2xl shadow-cyan-100/40 border border-cyan-50 space-y-6">
                    <p class="text-sm text-gray-500 mb-6 font-medium leading-relaxed bg-cyan-50/50 p-4 rounded-2xl italic border-l-4 border-cyan-400">"Nenhum de nós é tão bom quanto todos nós juntos em prol do meio ambiente de nossa cidade."</p>
                    
                    <div class="space-y-4">
                        <div class="group">
                            <label class="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest group-focus-within:text-cyan-600 transition-colors">Nome Completo</label>
                            <input type="text" class="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-4 outline-none focus:bg-white focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-200 transition-all" placeholder="Como quer ser chamado?" />
                        </div>
                        
                        <div class="group">
                            <label class="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest group-focus-within:text-cyan-600 transition-colors">WhatsApp</label>
                            <input type="tel" class="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-4 outline-none focus:bg-white focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-200 transition-all" placeholder="(19) 99999-9999" />
                        </div>

                        <div class="group">
                            <label class="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest group-focus-within:text-cyan-600 transition-colors">Foco de Atuação</label>
                            <select class="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-4 outline-none focus:bg-white focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-200 transition-all appearance-none">
                                <option>Educação Ambiental Escolar</option>
                                <option>Plantio e Manejo de Mudas</option>
                                <option>Apoio na Fiscalização</option>
                                <option>Gestão de Eventos Eco</option>
                            </select>
                        </div>
                    </div>

                    <button 
                        onclick="comdemaRouter.submitVoluntario()"
                        class="w-full bg-cyan-600 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-cyan-200 hover:bg-cyan-700 hover:-translate-y-1 active:translate-y-0 transition-all uppercase tracking-widest text-sm"
                    >
                        SOLICITAR ADMISSÃO
                    </button>
                </div>
            </div>
        </div>
    `;
};

var renderContentList = (title, items, color) => {
    // Filter items based on contentSearch
    const filteredItems = items.filter(item => 
        item.title.toLowerCase().includes(state.filters.contentSearch.toLowerCase()) ||
        item.desc.toLowerCase().includes(state.filters.contentSearch.toLowerCase())
    );

    return `
        <div class="min-h-screen bg-gray-50 pb-24 animate-fade-in">
            <div class="bg-white/80 backdrop-blur-md p-4 flex items-center gap-4 border-b sticky top-0 z-40">
                <button onclick="comdemaRouter.navigate('home')" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <i data-lucide="arrow-left" size="20"></i>
                </button>
                <h2 class="text-xl font-black text-gray-800 tracking-tight">${title}</h2>
            </div>
            
            <div class="p-4 max-w-2xl mx-auto space-y-6">
                <!-- Barra de Pesquisa de Conteúdo -->
                <div class="relative group">
                    <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <i data-lucide="search" size="16" class="text-gray-400"></i>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Pesquisar em ${title}..."
                        value="${state.filters.contentSearch}"
                        oninput="state.filters.contentSearch = this.value; comdemaRouter.render();"
                        class="w-full bg-white border border-gray-100 rounded-2xl p-4 pl-12 text-sm outline-none focus:ring-4 focus:ring-blue-500/5 transition-all shadow-sm"
                    />
                </div>

                <div class="space-y-4">
                    ${filteredItems.map(item => `
                        <div 
                            class="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden ${item.onClick ? 'cursor-pointer active:scale-[0.98]' : ''}"
                            ${item.onClick ? `onclick="${item.onClick}"` : ''}
                        >
                        ${item.image ? `
                            <div class="w-full h-44 overflow-hidden relative">
                                <img src="${item.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400';">
                                <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                                <div class="absolute bottom-4 left-4 flex items-center gap-2">
                                     <span class="text-[9px] font-black text-white/90 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg uppercase tracking-widest">
                                        ${item.date || 'Hoje'}
                                     </span>
                                </div>
                            </div>
                        ` : `
                            <div class="w-full h-2 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                        `}
                        <div class="p-6 flex flex-col gap-3">
                            <div class="flex justify-between items-start">
                                 <span class="text-[10px] font-black uppercase px-3 py-1.5 rounded-xl tracking-wider shadow-sm" style="background-color: ${color}15; color: ${color}; border: 1px solid ${color}20">
                                   ${item.tag || 'Informativo'}
                                 </span>
                                 <div class="bg-gray-50 p-2 rounded-2xl group-hover:bg-blue-50 transition-colors">
                                    <i data-lucide="chevron-right" size="20" class="text-gray-300 group-hover:text-blue-600 transition-colors"></i>
                                </div>
                            </div>
                            <h4 class="font-black text-gray-800 leading-tight text-xl group-hover:text-blue-900 transition-colors tracking-tight">${item.title}</h4>
                            <p class="text-sm text-gray-500 leading-relaxed font-medium line-clamp-2">${item.desc}</p>
                            
                            <div class="pt-2 flex items-center gap-2 text-[10px] font-black text-blue-600/50 uppercase tracking-widest">
                                <span>Ler artigo completo</span>
                                <i data-lucide="arrow-right" size="12"></i>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
};
