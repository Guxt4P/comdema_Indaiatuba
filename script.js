// --- State Management ---
var state = {
    currentView: 'home',
    filters: {
        denunciaSearch: '',
        contentSearch: ''
    },
    denuncias: [
        {
            id: 1,
            user: 'Maria Oliveira',
            local: 'Parque Ecológico',
            categoria: 'Poda Drástica',
            descricao: 'Árvore centenária sendo cortada sem autorização na área de lazer.',
            likes: 45,
            comments: 8,
            status: 'Em Fiscalização',
            date: '05/05/2026',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKcVoihZ3TLIlosWsitiervpLj3xtYHQM0ZA&s'
        },
        {
            id: 2,
            user: 'João Silva',
            local: 'Jardim Morada do Sol',
            categoria: 'Descarte Irregular',
            descricao: 'Entulho jogado na margem do Rio Jundiaí próximo à ponte.',
            likes: 12,
            comments: 3,
            status: 'Em análise',
            date: '06/05/2026',
            image: 'https://diariodovale.com.br/wp-content/uploads/2018/07/Rio-Barra-Mansa-2.jpeg'
        },
    ],
    forms: {
        denuncia: { local: '', categoria: '', descricao: '', nome: '', image: null },
        voluntario: { nome: '', whatsapp: '', foco: 'Educação Ambiental Escolar' }
    },
    modalStep: 0,
    selectedArticle: null
};

// --- Árvores e Pragas: Artigos ---
var arvoresData = [
    {
        id: 'leucenas',
        title: 'Alerta: Invasão de Leucenas',
        tag: 'ALERTA',
        color: '#ef4444',
        icon: 'alert-triangle',
        date: 'Mai 2026',
        intro: 'Esta espécie exótica está sufocando as árvores nativas de Indaiatuba. Saiba como identificar e reportar.',
        banner: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Leucaena_leucocephala_-_Jardin_botanique_de_Porrentruy.jpg/1200px-Leucaena_leucocephala_-_Jardin_botanique_de_Porrentruy.jpg',
        sections: [
            { icon: 'search', title: 'O que é a Leucena?', body: 'A Leucena (Leucaena leucocephala) é uma árvore originária da América Central introduzida no Brasil como forrageira. Em Indaiatuba, ela se espalhou de forma descontrolada e compete com espécies nativas do Cerrado e Mata Atlântica.' },
            { icon: 'eye', title: 'Como Identificar?', body: 'Folhas pequenas, bipinadas (folhinhas ao longo de um galho central). Flores brancas em formato de pompom. Vagens compridas e achatadas com muitas sementes. Cresce muito rápido em terrenos vazios, margens de estradas e parques.' },
            { icon: 'skull', title: 'Por Que é um Problema?', body: 'A Leucena produz uma toxina chamada mimosina que inibe o crescimento de outras plantas ao redor. Ela ocupa o espaço de espécies nativas como ipês, aroeiras e jacarandás, empobrecendo a biodiversidade e afetando a fauna local.' },
            { icon: 'megaphone', title: 'O Que Você Pode Fazer?', body: 'Se identificar uma Leucena em área pública (parques, praças, calçadas), use a aba Denunciar deste portal. Não tente remover sozinho — o controle correto exige técnica para evitar rebrotamento.' }
        ]
    },
    {
        id: 'paineiras',
        title: 'Saúde das Paineiras',
        tag: 'MANUTENÇÃO',
        color: '#d97706',
        icon: 'tree-deciduous',
        date: 'Abr 2026',
        intro: 'Monitoramento anual das paineiras do Parque Ecológico contra pragas de cupins e fungos sazonais.',
        banner: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Ceiba_speciosa_flowers.jpg/1200px-Ceiba_speciosa_flowers.jpg',
        sections: [
            { icon: 'info', title: 'A Paineira em Indaiatuba', body: 'A Paineira (Ceiba speciosa) é um dos símbolos da arborização urbana de Indaiatuba. Com seus troncos cheios de espinhos e flores rosas espetaculares, ela aparece em avenidas, praças e no Parque Ecológico. É uma espécie nativa e protegida.' },
            { icon: 'bug', title: 'Ameaça dos Cupins', body: 'O principal inimigo das paineiras urbanas são os cupins subterrâneos (Coptotermes gestroi). Eles atacam a madeira interna sem deixar sinais externos até que o dano seja grave. O monitoramento anual permite detectar infestações cedo.' },
            { icon: 'droplets', title: 'Fungos Sazonais', body: 'No período chuvoso (nov–mar), fungos como o Ganoderma podem atacar a base das paineiras mais velhas. O COMDEMA realiza inspeções visuais e aplica tratamentos preventivos com pasta bordalesa nos primeiros sinais de infecção.' },
            { icon: 'phone-call', title: 'Encontrou uma Paineira Doente?', body: 'Sinais de alerta: galhos caindo sem vento forte, presença de serragem fina na base, orifícios no tronco ou cogumelos crescendo na raiz. Ligue (19) 3801-8830 ou use o portal para reportar.' }
        ]
    },
    {
        id: 'calcada',
        title: 'O que plantar na minha calçada?',
        tag: 'RECOMENDAÇÃO',
        color: '#059669',
        icon: 'sprout',
        date: 'Mar 2026',
        intro: 'Lista atualizada de espécies autorizadas pela Secretaria de Meio Ambiente para calçamentos estreitos.',
        banner: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800',
        sections: [
            { icon: 'check-circle', title: 'Espécies Recomendadas (Pequeno Porte)', body: 'Para calçadas com menos de 2m de largura: Murta (Murraya paniculata), Pata-de-vaca anã (Bauhinia monandra), Ixora (Ixora coccinea) e Aroeira-pimenteira jovem. Todas com raízes menos agressivas ao pavimento.' },
            { icon: 'x-circle', title: 'Espécies Proibidas em Calçadas', body: 'Ficus, Sibipiruna, Tipuana e Mangueira são proibidas em calçadas estreitas pois suas raízes levantam o piso, obstruem redes de esgoto e podem tombar causando acidentes. O plantio irregular pode gerar multa.' },
            { icon: 'clipboard-list', title: 'Como Solicitar o Plantio', body: 'O COMDEMA disponibiliza mudas gratuitamente para moradores cadastrados. Compareça à sede (Av. Eng. Fábio Roberto Barnabé, 2800) com RG, comprovante de endereço e foto da calçada. Mudas entregues em até 15 dias úteis.' },
            { icon: 'sun', title: 'Dicas de Plantio e Cuidado', body: 'Cave um buraco de 60x60cm, misture terra preta com esterco curtido (3:1), regue bem nos primeiros 30 dias. Evite plantar perto de postes ou bueiros. A sombra adequada pode reduzir a temperatura local em até 4°C no verão.' }
        ]
    }
];

// --- Comunicação: Artigos ---
const comunicacaoData = [
    {
        id: 'matas-ciliares',
        title: 'Preservação das Matas Ciliares',
        tag: 'NOTA OFICIAL',
        color: '#2563eb',
        icon: 'file-text',
        date: 'Mai 2026',
        intro: 'O COMDEMA publica novas diretrizes rígidas para proprietários rurais sobre a proteção das margens de rios locais.',
        banner: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
        sections: [
            { icon: 'scale', title: 'Base Legal', body: 'O Código Florestal (Lei 12.651/2012) exige a preservação de matas ciliares como Áreas de Preservação Permanente (APP). Em Indaiatuba, a faixa mínima varia de 30 a 100 metros conforme a largura do rio.' },
            { icon: 'alert-triangle', title: 'Novas Diretrizes', body: 'A partir de junho/2026, proprietários rurais com APPs degradadas terão 12 meses para apresentar Plano de Recuperação. O descumprimento pode resultar em multas de R$ 5.000 a R$ 50.000 por hectare degradado.' },
            { icon: 'tree-deciduous', title: 'Programa de Reflorestamento', body: 'O COMDEMA em parceria com o viveiro municipal oferece até 500 mudas nativas gratuitas por propriedade para recuperação de matas ciliares. Espécies como Ingá, Embaúba e Guapuruvu são priorizadas.' },
            { icon: 'phone', title: 'Como Regularizar', body: 'Proprietários podem agendar visita técnica gratuita pelo telefone (19) 3801-8830 ou e-mail meioambiente@indaiatuba.sp.gov.br. A equipe do COMDEMA fará o diagnóstico e orientará o plano de recuperação.' }
        ]
    },
    {
        id: 'plenaria',
        title: 'Resultados Plenária de Maio',
        tag: 'REUNIÃO',
        color: '#2563eb',
        icon: 'users',
        date: 'Mai 2026',
        intro: 'Confira as decisões votadas para o novo zoneamento ambiental de Indaiatuba na 24ª reunião ordinária.',
        banner: 'https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=800',
        sections: [
            { icon: 'vote', title: 'Votações Aprovadas', body: '1) Ampliação da APA do Rio Jundiaí em 45 hectares. 2) Criação de corredor ecológico entre o Parque Ecológico e o Parque da Cidade. 3) Proibição de poda drástica em IPÊs urbanos sem laudo técnico.' },
            { icon: 'map', title: 'Novo Zoneamento', body: 'O zoneamento ambiental de 2026 reclassifica 3 áreas de expansão urbana como Zonas de Interesse Ambiental (ZIA), impedindo loteamentos em áreas de recarga de aquífero no bairro Jardim Bela Vista.' },
            { icon: 'calendar', title: 'Próxima Reunião', body: 'A 25ª reunião ordinária está agendada para 12/06/2026, às 19h, no auditório da Secretaria de Meio Ambiente. Pauta: regulamentação de hortas comunitárias em áreas públicas.' },
            { icon: 'hand-metal', title: 'Participe!', body: 'As plenárias são abertas ao público. Qualquer cidadão pode solicitar a palavra ao final da sessão para levantar demandas ambientais do seu bairro. Compareça e faça sua voz ser ouvida.' }
        ]
    },
    {
        id: 'poda',
        title: 'Manual de Poda Responsável',
        tag: 'UTILIDADE',
        color: '#2563eb',
        icon: 'book-open',
        date: 'Abr 2026',
        intro: 'Guia completo sobre quando e como solicitar a autorização da prefeitura para intervir em árvores urbanas.',
        banner: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
        sections: [
            { icon: 'alert-circle', title: 'Quando a Poda é Necessária?', body: 'Galhos secos ou mortos que oferecem risco, galhos que tocam na fiação elétrica, obstrução de iluminação pública ou sinalização de trânsito, e raízes que danificam calçadas ou estruturas.' },
            { icon: 'clipboard-list', title: 'Como Solicitar Autorização', body: 'Acesse o portal da prefeitura ou vá à Secretaria de Meio Ambiente com: RG, comprovante de endereço, 3 fotos da árvore (frente, lateral e detalhe do problema). O prazo de análise é de 5 a 10 dias úteis.' },
            { icon: 'x-circle', title: 'O Que é PROIBIDO', body: 'Poda drástica (remover mais de 30% da copa), corte total sem autorização, uso de motosserra em área urbana sem alvará, e qualquer intervenção em árvores imunes ao corte (IPÊs, Paineiras e Jequitibás).' },
            { icon: 'shield', title: 'Penalidades', body: 'Poda irregular: multa de R$ 500 a R$ 5.000. Corte não autorizado de árvore protegida: multa de R$ 10.000 a R$ 50.000 + obrigação de plantar 10 mudas compensatórias. Denúncias são anônimas.' }
        ]
    }
];

// --- Educação Ambiental: Artigos ---
var educacaoData = [
    {
        id: 'escola-sustentavel',
        title: 'Projeto Escola Sustentável',
        tag: 'PROJETO',
        color: '#059669',
        icon: 'school',
        date: 'Mai 2026',
        intro: 'Como transformar o ambiente escolar em um laboratório vivo de ecologia e reciclagem.',
        banner: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
        sections: [
            { icon: 'target', title: 'Objetivo do Projeto', body: 'Capacitar 100% das escolas municipais de Indaiatuba com hortas pedagógicas, composteiras e sistemas de coleta seletiva até 2027. Atualmente, 34 das 52 escolas já participam do programa.' },
            { icon: 'sprout', title: 'Horta Pedagógica', body: 'Cada escola recebe um kit com caixas de cultivo, sementes de hortaliças e ervas, ferramentas infantis e manual do professor. Os alunos aprendem sobre ciclo das plantas, nutrição e responsabilidade ambiental.' },
            { icon: 'recycle', title: 'Coleta Seletiva Escolar', body: 'Lixeiras coloridas (papel, plástico, orgânico e rejeito) são instaladas em cada sala. Os alunos são "fiscais ambientais" e monitoram a separação correta. A escola com melhor desempenho ganha prêmio no final do ano.' },
            { icon: 'award', title: 'Como Participar', body: 'Diretores podem inscrever suas escolas pelo e-mail educaeco@indaiatuba.sp.gov.br. O COMDEMA fornece todos os materiais e capacitação para professores sem custo. Prazo: inscrições abertas o ano todo.' }
        ]
    },
    {
        id: 'compostagem',
        title: 'Compostagem Urbana 101',
        tag: 'TUTORIAL',
        color: '#059669',
        icon: 'leaf',
        date: 'Abr 2026',
        intro: 'Guia prático para reduzir 50% do seu lixo doméstico utilizando técnicas de compostagem em apartamentos.',
        banner: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
        sections: [
            { icon: 'help-circle', title: 'O Que é Compostagem?', body: 'É o processo natural de decomposição de matéria orgânica (restos de comida, folhas, borra de café) que se transforma em adubo rico em nutrientes. Em apartamentos, usa-se a composteira com minhocas californianas.' },
            { icon: 'check-circle', title: 'O Que PODE Compostar', body: 'Cascas de frutas e legumes, borra de café e filtro, cascas de ovo trituradas, folhas secas, saquinhos de chá, guardanapos usados, serragem e aparas de grama.' },
            { icon: 'x-circle', title: 'O Que NÃO Pode', body: 'Carnes, ossos, laticínios, comida cozida com óleo, fezes de animais, plantas doentes, madeira tratada e papel plastificado. Esses itens atraem pragas e geram mau cheiro.' },
            { icon: 'package', title: 'Kit Composteira Grátis', body: 'O COMDEMA distribui kits de composteira doméstica (3 caixas + minhocas + manual) para moradores cadastrados. Retire na sede com RG e comprovante de endereço. Limitado a 1 kit por residência.' }
        ]
    },
    {
        id: 'salto-itici',
        title: 'Patrimônio: O Salto do Itici',
        tag: 'PATRIMÔNIO',
        color: '#059669',
        icon: 'mountain',
        date: 'Mar 2026',
        intro: 'Uma jornada pela história natural da nossa cachoeira mais icônica e por que ela precisa de nós.',
        banner: 'https://images.unsplash.com/photo-1432405972618-c6b0cfba8673?w=800',
        sections: [
            { icon: 'history', title: 'História', body: 'O Salto do Itici é uma cachoeira natural no Rio Jundiaí que dá origem ao nome de Indaiatuba (Yndaiá-tyba = "lugar de muitas palmeiras"). Era utilizada pelos povos Tupi-Guarani como ponto de encontro e pesca.' },
            { icon: 'droplets', title: 'Situação Atual', body: 'Nos últimos 20 anos, a vazão do salto diminuiu 40% devido ao desmatamento das nascentes e aumento da captação urbana. Em meses secos, o salto chega a ficar intermitente, algo inédito na história registrada.' },
            { icon: 'shield', title: 'Programa de Proteção', body: 'O COMDEMA lidera o Programa Nascentes Vivas, que reflorestou 12 hectares de mata ciliar ao redor das nascentes que alimentam o salto. A meta é atingir 30 hectares até 2028 para recuperar a vazão histórica.' },
            { icon: 'map-pin', title: 'Visitação', body: 'O Salto do Itici pode ser visitado pelo Parque Ecológico aos sábados e domingos, das 8h às 17h. O acesso é gratuito e há trilha guiada (agendar pelo WhatsApp do parque). Proibido banho e uso de sabonete/shampoo.' }
        ]
    }
];

// --- Eventos: Artigos ---
var eventosData = [
    {
        id: 'forum',
        title: 'Fórum de Sustentabilidade',
        tag: 'FÓRUM',
        color: '#7c3aed',
        icon: 'mic',
        date: '15 Jun',
        intro: 'Debate aberto sobre o impacto das mudanças climáticas no regime de chuvas da bacia do Rio Capivari.',
        banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
        sections: [
            { icon: 'clock', title: 'Quando e Onde', body: 'Data: 15 de junho de 2026, das 9h às 17h. Local: Auditório da Secretaria de Meio Ambiente (Av. Eng. Fábio Roberto Barnabé, 2800). Entrada gratuita com inscrição prévia.' },
            { icon: 'users', title: 'Palestrantes Confirmados', body: 'Dr. Paulo Moutinho (IPAM Amazônia) — Mudanças climáticas e cidades. Prof. Ana Lúcia Brandimarte (USP) — Recursos hídricos urbanos. Eng. Ricardo Viani (UNICAMP) — Restauração ecológica em áreas urbanas.' },
            { icon: 'message-circle', title: 'Mesas de Debate', body: 'Mesa 1: Como Indaiatuba pode se adaptar a secas mais longas? Mesa 2: O papel dos cidadãos na gestão hídrica. Mesa 3: Arborização urbana como estratégia de resfriamento.' },
            { icon: 'ticket', title: 'Inscrição', body: 'Vagas limitadas a 200 participantes. Inscreva-se pelo portal ou pelo e-mail eventos@indaiatuba.sp.gov.br. Emitimos certificado de participação de 8h para profissionais e estudantes.' }
        ]
    },
    {
        id: 'trilha',
        title: 'Eco-Trilha: Nascentes Urbanas',
        tag: 'TRILHA',
        color: '#7c3aed',
        icon: 'footprints',
        date: '22 Jun',
        intro: 'Expedição guiada para conhecer os olhos d\'água que alimentam nossos lagos. Vagas limitadas.',
        banner: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
        sections: [
            { icon: 'map', title: 'Percurso', body: 'Trilha de 4km (dificuldade leve) saindo do Parque Ecológico, passando pelas nascentes do Córrego Barnabé e chegando ao Lago da Fazenda. Tempo estimado: 2h30 com paradas educativas.' },
            { icon: 'shirt', title: 'O Que Levar', body: 'Calçado fechado (tênis ou bota), protetor solar, repelente, garrafa d\'água (mínimo 1L), lanche leve e câmera fotográfica. Não é permitido som mecânico, animais de estimação e descartáveis.' },
            { icon: 'users', title: 'Para Quem', body: 'Aberta a maiores de 10 anos acompanhados de responsável. Grupos escolares têm prioridade (até 15 alunos por escola). Guias biólogos do COMDEMA acompanham todo o percurso.' },
            { icon: 'calendar-check', title: 'Inscrição', body: 'Vagas: 30 por edição. Inscrições pelo WhatsApp (19) 99887-6543 de segunda a sexta, das 8h às 17h. Confirmação por mensagem 48h antes do evento. Gratuito.' }
        ]
    },
    {
        id: 'eco-troca',
        title: 'Eco-Troca Solidária',
        tag: 'SOCIAL',
        color: '#7c3aed',
        icon: 'repeat',
        date: '05 Jul',
        intro: 'Troque seus recicláveis por mudas de árvores frutíferas e nativas na Praça Dom Pedro.',
        banner: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
        sections: [
            { icon: 'recycle', title: 'Como Funciona', body: 'Traga materiais recicláveis limpos e separados. A cada 2kg de recicláveis, você recebe 1 muda de árvore. Máximo de 5 mudas por pessoa. Aceitamos papel, papelão, plástico, metal e vidro.' },
            { icon: 'tree-deciduous', title: 'Mudas Disponíveis', body: 'Frutíferas: Jabuticabeira, Pitangueira, Acerola e Limão-siciliano. Nativas: Ipê-amarelo, Aroeira-pimenteira, Pau-brasil e Jequitibá. Sujeito à disponibilidade no dia do evento.' },
            { icon: 'map-pin', title: 'Local e Horário', body: 'Praça Dom Pedro II (Centro de Indaiatuba), das 8h às 14h. Ponto de referência: próximo ao coreto central. Estacionamento gratuito nas ruas adjacentes.' },
            { icon: 'heart', title: 'Impacto Social', body: 'Os recicláveis coletados são doados à cooperativa COOPERINDAIA, gerando renda para 45 famílias catadoras. Em 2025, o Eco-Troca coletou 8 toneladas de recicláveis e distribuiu 2.300 mudas.' }
        ]
    }
];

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

// --- Component Renderers ---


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
                            class="bg-white rounded-[2rem] border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-all group overflow-hidden ${item.onClick ? 'cursor-pointer active:scale-[0.98]' : ''}"
                            ${item.onClick ? `onclick="${item.onClick.replace('comdemaRouter.', 'comdemaRouter.')}"` : ''}
                        >
                        ${item.image ? `
                            <div class="w-full h-36 overflow-hidden relative">
                                <img src="${item.image}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="${item.title}" onerror="this.parentElement.style.display='none'">
                                <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                            </div>
                        ` : ''}
                        <div class="p-5 flex flex-col gap-3">
                            <div class="flex justify-between items-center">
                                 <span class="text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider" style="background-color: ${color}15; color: ${color}">
                                   ${item.tag || 'Informativo'}
                                 </span>
                                 <span class="text-[10px] text-gray-400 font-bold">${item.date || 'Recente'}</span>
                            </div>
                            <h4 class="font-black text-gray-800 leading-tight text-lg group-hover:text-blue-900 transition-colors">${item.title}</h4>
                            <p class="text-sm text-gray-500 leading-relaxed font-medium line-clamp-3">${item.desc}</p>
                            <div class="flex justify-end pt-2">
                                <div class="bg-gray-50 p-2 rounded-full group-hover:bg-blue-50 transition-colors">
                                    <i data-lucide="chevron-right" size="18" class="text-gray-300 group-hover:text-blue-600 transition-colors"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
};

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
                item.classList.add('text-blue-600', 'scale-110');
                item.classList.remove('text-gray-400');
                if (iconDiv) iconDiv.classList.add('bg-blue-50');
            } else {
                item.classList.remove('text-blue-600', 'scale-110');
                item.classList.add('text-gray-400');
                if (iconDiv) iconDiv.classList.remove('bg-blue-50');
            }
        });

        // Special case for Alerta button
        const alertaBtn = document.getElementById('nav-denuncia');
        if (state.currentView === 'denuncia') {
            alertaBtn.classList.add('bg-red-700', 'ring-4', 'ring-red-50');
            alertaBtn.classList.remove('bg-red-600');
        } else {
            alertaBtn.classList.remove('bg-red-700', 'ring-4', 'ring-red-50');
            alertaBtn.classList.add('bg-red-600');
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
        const toast = document.getElementById('toast');
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3000);
    },

    submitVoluntario: () => {
        document.getElementById('app-content').innerHTML = renderVoluntario(true);
        lucide.createIcons();
    }
};

// --- UI Logic ---

var ui = {
    showToast: (message) => {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    },
    toggleMenu: () => {
        const drawer = document.getElementById('menu-drawer');
        const overlay = document.getElementById('menu-overlay');
        const isOpen = drawer.classList.contains('open');

        if (isOpen) {
            drawer.classList.remove('open');
            overlay.classList.remove('open');
        } else {
            drawer.classList.add('open');
            overlay.classList.add('open');
            lucide.createIcons(); // Re-initialize icons in drawer
        }
    },

    showPriorityModal: () => {
        const overlay = document.getElementById('priority-overlay');
        overlay.classList.add('open');
        overlay.classList.remove('hidden');
        ui.renderPriorityStep();
    },

    closePriorityModal: () => {
        const overlay = document.getElementById('priority-overlay');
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
