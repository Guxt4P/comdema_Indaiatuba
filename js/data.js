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
        banner: 'https://images.unsplash.com/photo-1596436889106-be35c843f974?w=800',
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
        banner: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800',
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
        banner: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800',
        sections: [
            { icon: 'check-circle', title: 'Espécies Recomendadas (Pequeno Porte)', body: 'Para calçadas com menos de 2m de largura: Murta (Murraya paniculata), Pata-de-vaca anã (Bauhinia monandra), Ixora (Ixora coccinea) e Aroeira-pimenteira jovem. Todas com raízes menos agressivas ao pavimento.' },
            { icon: 'x-circle', title: 'Espécies Proibidas em Calçadas', body: 'Ficus, Sibipiruna, Tipuana e Mangueira são proibidas em calçadas estreitas pois suas raízes levantam o piso, obstruem redes de esgoto e podem tombar causando acidentes. O plantio irregular pode gerar multa.' },
            { icon: 'clipboard-list', title: 'Como Solicitar o Plantio', body: 'O COMDEMA disponibiliza mudas gratuitamente para moradores cadastrados. Compareça à sede (Av. Eng. Fábio Roberto Barnabé, 2800) com RG, comprovante de endereço e foto da calçada. Mudas entregues em até 15 dias úteis.' },
            { icon: 'sun', title: 'Dicas de Plantio e Cuidado', body: 'Cave um buraco de 60x60cm, misture terra preta com esterco curtido (3:1), regue bem nos primeiros 30 dias. Evite plantar perto de postes ou bueiros. A sombra adequada pode reduzir a temperatura local em até 4°C no verão.' }
        ]
    }
];

// --- Comunicação: Artigos ---
var comunicacaoData = [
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

var sobreData = {
    id: 'sobre',
    title: 'Sobre o COMDEMA',
    tag: 'INSTITUCIONAL',
    color: '#1e293b',
    icon: 'info',
    date: 'Indaiatuba, SP',
    intro: 'O Conselho Municipal de Defesa do Meio Ambiente é o órgão consultivo, deliberativo e de assessoramento da Prefeitura em questões ambientais.',
    banner: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    sections: [
        { icon: 'target', title: 'Nossa Missão', body: 'Promover a participação da sociedade civil na formulação de políticas públicas voltadas à preservação, conservação e recuperação ambiental de Indaiatuba.' },
        { icon: 'users', title: 'Composição', body: 'O conselho é formado paritariamente por representantes do Poder Público e de entidades da Sociedade Civil, garantindo um debate democrático e transparente.' },
        { icon: 'shield-check', title: 'Atribuições', body: 'Votar diretrizes de uso do solo, analisar impactos de grandes empreendimentos, gerir o Fundo Municipal de Meio Ambiente e educar a população sobre sustentabilidade.' },
        { icon: 'map-pin', title: 'Onde Estamos', body: 'Nossas reuniões ocorrem mensalmente na Secretaria de Meio Ambiente: Av. Eng. Fábio Roberto Barnabé, 2800 (Marginal Esquerda do Parque Ecológico).' }
    ]
};
