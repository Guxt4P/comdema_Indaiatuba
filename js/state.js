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
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAslcO7KmO7iocdYtUob-X2lS-yJmJCnRpIg&s'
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
            image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800'
        },
    ],
    forms: {
        denuncia: { local: '', categoria: '', descricao: '', nome: '', _showNome: false, image: null },
        voluntario: { nome: '', whatsapp: '', foco: 'Educação Ambiental Escolar' }
    },
    modalStep: 0,
    selectedArticle: null
};
