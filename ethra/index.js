const apiKey = "AIzaSyDqoLm-tWnf3zdcK6tHzhaF6cS6DoPK61c"; // Chave de API integrada

const DEFAULT_AGENTS = {
    sales: {
        name: 'Vendas Estratégicas',
        role: 'Especialista em Crescimento',
        desc: 'Análise de conversão e inteligência competitiva.',
        icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
        color: 'from-blue-600 to-indigo-600',
        status: 'Ativo',
        load: 42
    },
    support: {
        name: 'Sucesso do Cliente',
        role: 'Operações Técnicas',
        desc: 'Resolução complexa de tickets e satisfação.',
        icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
        color: 'from-emerald-500 to-teal-600',
        status: 'Idle',
        load: 0
    },
    ops: {
        name: 'Gestão de Operações',
        role: 'Arquiteto de Processos',
        desc: 'Automação de fluxos e eficiência escalar.',
        icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
        color: 'from-orange-500 to-amber-600',
        status: 'Otimizando',
        load: 89
    },
    ceo: {
        name: 'Conselheiro Executivo',
        role: 'Diretor de Estratégia',
        desc: 'Decisões de capital e visão de mercado.',
        icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9l-.707.707M12 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z',
        color: 'from-slate-800 to-slate-950',
        status: 'Ativo',
        load: 15
    }
};

let AGENTS = JSON.parse(localStorage.getItem('ethra_agents')) || DEFAULT_AGENTS;

const MARKETPLACE_AGENTS = {
    marketing: {
        name: 'Marketing Criativo',
        role: 'Gerador de Conteúdo',
        desc: 'Criação de posts, blogs e copy para redes sociais.',
        icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z',
        color: 'from-pink-500 to-rose-600',
        price: 'R$ 499/mês'
    },
    hr: {
        name: 'Recursos Humanos',
        role: 'Gestão de Talentos',
        desc: 'Triagem de currículos e onboarding automático.',
        icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
        color: 'from-cyan-500 to-blue-600',
        price: 'R$ 350/mês'
    },
    legal: {
        name: 'Consultor Jurídico',
        role: 'Compliance & Contratos',
        desc: 'Análise de riscos e revisão contratual.',
        icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3',
        color: 'from-slate-600 to-slate-800',
        price: 'R$ 890/mês'
    },
    data: {
        name: 'Cientista de Dados',
        role: 'Analytics Avançado',
        desc: 'Modelagem preditiva e limpeza de datasets.',
        icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
        color: 'from-violet-500 to-purple-600',
        price: 'R$ 600/mês'
    }
};

const RECENT_ACTIVITIES = [
    { time: 'Agora', agent: 'Vendas Estratégicas', task: 'Análise de Rotatividade completa para o 1º Trimestre' },
    { time: 'Há 5m', agent: 'Gestão de Operações', task: 'Fluxo de logística otimizado (+12%)' },
    { time: 'Há 12m', agent: 'Conselheiro Executivo', task: 'Relatório de Fusões e Aquisições enviado' },
    { time: 'Há 45m', agent: 'Sucesso do Cliente', task: 'Resolução de 24 tickets pendentes' }
];

const savedUser = JSON.parse(localStorage.getItem('ethra_current_user') || 'null');

// Helper para normalizar a estrutura da KB (string antiga vs objeto novo)
const normalizeKb = (kb) => {
    if (!kb) return { general: '', products: '', brand: '' };
    if (typeof kb === 'string') return { general: kb, products: '', brand: '' };
    return kb;
};

let state = {
    page: savedUser ? 'dashboard' : 'landing',
    authMode: 'login',
    showTerms: false,
    showPrivacy: false,
    showEcosystem: false,
    user: savedUser,
    company: savedUser ? { ...savedUser.company, kb: normalizeKb(savedUser.company.kb) } : {
        name: 'InnovateCorp SA',
        plan: 'ENTERPRISE',
        kb: {
            general: 'Empresa focada em biotecnologia. SLA de 99.9%. Faturamento anual R$ 300.000.000,00.',
            products: '- Sequenciador Genético Alpha\n- Software de Análise BioData\n- Consultoria em CRISPR',
            brand: '- Tom de voz: Profissional, inovador e científico.\n- Cores primárias: Indigo e Emerald.'
        }
    },
    kbSection: 'general',
    kbFiles: [
        { name: 'Manual_Operacoes_2025.pdf', size: '2.4 MB', status: 'completed' }
    ],
    kbHistory: { general: [], products: [], brand: [] },
    kbRedo: { general: [], products: [], brand: [] },
    activeAgent: null,
    messages: [],
    isTyping: false,
    workflows: JSON.parse(localStorage.getItem('ethra_workflows')) || [
        {
            id: 'wf-1',
            name: 'Triagem de Leads',
            desc: 'Qualificação automática de novos contatos do CRM.',
            status: 'active',
            type: 'trigger',
            icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
            color: 'text-indigo-600 bg-indigo-50',
            stats: { runs: 142, last: '2m atrás' },
            steps: ['CRM', 'AI', 'Email']
        },
        {
            id: 'wf-2',
            name: 'Relatório Executivo',
            desc: 'Compilação diária de KPIs e envio para diretoria.',
            status: 'scheduled',
            type: 'schedule',
            icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
            color: 'text-purple-600 bg-purple-50',
            stats: { runs: 1, last: '08:00 AM' },
            steps: ['08:00', 'Data', 'Email']
        }
    ],
    showWorkflowModal: false,
    members: JSON.parse(localStorage.getItem('ethra_members')) || [
        { id: 1, name: 'Carlos Silva', email: 'carlos@empresa.com', role: 'Admin', status: 'active', avatar: 'CS' },
        { id: 2, name: 'Ana Costa', email: 'ana@empresa.com', role: 'Editor', status: 'active', avatar: 'AC' },
        { id: 3, name: 'Pedro Santos', email: 'pedro@empresa.com', role: 'Viewer', status: 'invited', avatar: 'PS' }
    ],
    showMemberModal: false,
    integrations: [
        { id: 'slack', name: 'Slack', category: 'Comunicação', desc: 'Notificações e comandos via chat.', status: 'connected', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', color: 'text-purple-600 bg-purple-50' },
        { id: 'gdrive', name: 'Google Drive', category: 'Armazenamento', desc: 'Sincronização de documentos.', status: 'disconnected', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z', color: 'text-blue-600 bg-blue-50' },
        { id: 'salesforce', name: 'Salesforce', category: 'CRM', desc: 'Gestão de leads e pipeline.', status: 'connected', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', color: 'text-sky-600 bg-sky-50' },
        { id: 'github', name: 'GitHub', category: 'Desenvolvimento', desc: 'Integração com repositórios.', status: 'disconnected', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4', color: 'text-slate-800 bg-slate-100' },
        { id: 'notion', name: 'Notion', category: 'Produtividade', desc: 'Bases de conhecimento wiki.', status: 'disconnected', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: 'text-slate-600 bg-slate-50' },
        { id: 'hubspot', name: 'HubSpot', category: 'Marketing', desc: 'Automação de inbound marketing.', status: 'disconnected', icon: 'M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z', color: 'text-orange-600 bg-orange-50' }
    ],
    notifications: [
        { id: 1, title: 'Novo Agente Disponível', message: 'O modelo "Analista Financeiro v2" já pode ser ativado.', time: 'Há 10 min', type: 'info', read: false },
        { id: 2, title: 'Alerta de Segurança', message: 'Tentativa de login suspeita bloqueada em São Paulo.', time: 'Há 1 hora', type: 'warning', read: false },
        { id: 3, title: 'Relatório Mensal', message: 'O relatório de performance de Março está pronto.', time: 'Há 3 horas', type: 'success', read: false },
        { id: 4, title: 'Manutenção Programada', message: 'O sistema entrará em manutenção dia 15 às 03:00.', time: 'Ontem', type: 'info', read: true }
    ]
};

function render() {
    const root = document.getElementById('app');
    
    if (state.page === 'landing') {
        root.innerHTML = renderLanding();
    } else if (state.page === 'auth') {
        root.innerHTML = renderAuth();
    } else {
        root.innerHTML = `
            <div class="flex min-h-screen overflow-hidden">
                ${renderSidebar()}
                <main class="flex-grow flex flex-col h-screen overflow-y-auto no-scrollbar">
                    ${state.page === 'dashboard' ? renderDashboard() : ''}
                    ${state.page === 'agents' ? renderAgentsHub() : ''}
                    ${state.page === 'marketplace' ? renderMarketplace() : ''}
                    ${state.page === 'agent' ? renderAgentChat() : ''}
                    ${state.page === 'reports' ? renderReports() : ''}
                    ${state.page === 'workflows' ? renderWorkflows() : ''}
                    ${state.page === 'team' ? renderTeam() : ''}
                    ${state.page === 'integrations' ? renderIntegrations() : ''}
                    ${state.page === 'knowledge' ? renderKnowledgeBase() : ''}
                    ${state.page === 'settings' ? renderSettings() : ''}
                    ${state.page === 'notifications' ? renderNotifications() : ''}
                    ${state.page === 'profile' ? renderProfile() : ''}
                    ${[].includes(state.page) ? renderPlaceholder() : ''}
                </main>
            </div>
        `;
    }
}

function renderLanding() {
    return `
        <div class="min-h-screen flex flex-col">
            ${renderTermsModal()}
            ${renderPrivacyModal()}
            ${renderEcosystemModal()}
            
            <!-- Navbar -->
            <nav class="flex justify-between items-center px-6 md:px-12 py-6 max-w-[1400px] mx-auto w-full relative z-50">
                <div class="flex items-center gap-3 text-2xl font-black tracking-tighter cursor-pointer group" onclick="navigate('landing')">
                    <img src="logo%20coruja%20gradiente.png" class="w-10 h-10 rounded-xl shadow-lg shadow-indigo-500/20 border border-indigo-500/10 object-cover transition-transform group-hover:scale-105" alt="ETHRA Logo">
                    <span class="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">ETHRA</span>
                </div>
                <div class="flex items-center gap-10">
                    <button onclick="toggleEcosystem()" class="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors">Ecossistema</button>
                    <button onclick="navigate('auth')" class="bg-slate-900 text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200">Acessar a Conta</button>
                </div>
            </nav>

            <!-- Hero Section -->
            <div class="flex-grow flex flex-col items-center pt-20 px-6 relative overflow-hidden">
                <!-- Background Blobs -->
                <div class="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-gradient-to-b from-indigo-500/10 to-purple-500/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
                <div class="absolute bottom-0 left-0 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

                <div class="text-center max-w-5xl mx-auto mb-16 relative z-10">
                    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-indigo-100 shadow-sm mb-8 animate-fade-in hover:scale-105 transition-transform cursor-default">
                        <span class="relative flex h-2 w-2">
                          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                          <span class="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                        </span>
                        <span class="text-[10px] font-black text-indigo-600 uppercase tracking-widest">ETHRA 2.0 • Inteligência Autônoma</span>
                    </div>
                    
                    <h1 class="text-6xl md:text-8xl font-[900] text-slate-900 leading-[0.95] tracking-tight mb-8 animate-slide-up drop-shadow-sm">
                        O sistema operacional <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x">do futuro do trabalho.</span>
                    </h1>
                    
                    <p class="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed mb-10 animate-slide-up font-medium" style="animation-delay: 100ms">
                        Não apenas mais uma IA. Uma força de trabalho digital completa que planeja, executa e otimiza operações complexas enquanto você dorme.
                    </p>
                    
                    <div class="flex flex-col md:flex-row justify-center gap-4 animate-slide-up" style="animation-delay: 200ms">
                        <button onclick="navigate('auth')" class="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-500/20 hover:-translate-y-1 hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 group">
                            Começar Agora
                            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </button>
                        <button class="bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-700 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:border-indigo-200 hover:text-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200/50">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Ver Demonstração
                        </button>
                    </div>
                </div>

                <!-- Dashboard Preview (3D Tilt) -->
                <div class="relative w-full max-w-6xl mx-auto perspective-1000 mb-32 animate-slide-up" style="animation-delay: 300ms">
                    <div class="relative transform rotate-x-12 scale-95 hover:scale-100 hover:rotate-x-0 transition-all duration-1000 ease-out group">
                        <!-- Glow Effect -->
                        <div class="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
                        
                        <div class="bg-slate-900 rounded-t-2xl p-3 flex items-center gap-2 border-b border-slate-800">
                            <div class="w-3 h-3 rounded-full bg-red-500"></div>
                            <div class="w-3 h-3 rounded-full bg-amber-500"></div>
                            <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        </div>
                        <div class="bg-white rounded-b-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-[16/9] relative">
                            <!-- Mock UI -->
                            <div class="absolute inset-0 bg-slate-50 flex">
                                <div class="w-64 bg-slate-900 h-full hidden md:block"></div>
                                <div class="flex-grow p-8">
                                    <div class="h-8 w-1/3 bg-slate-200 rounded-lg mb-8"></div>
                                    <div class="grid grid-cols-3 gap-6 mb-8">
                                        <div class="h-32 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
                                        <div class="h-32 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
                                        <div class="h-32 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
                                    </div>
                                    <div class="h-64 bg-white rounded-2xl shadow-sm border border-slate-100"></div>
                                </div>
                            </div>
                            <!-- Overlay Gradient -->
                            <div class="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-50"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Social Proof -->
            <div class="py-12 border-y border-slate-100 bg-white/50">
                <div class="max-w-6xl mx-auto px-6 text-center">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Empresas inovadoras que confiam na ETHRA</p>
                    <div class="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                        <!-- Simple Text Logos for Demo -->
                        <h3 class="text-xl font-black text-slate-800">ACME Corp</h3>
                        <h3 class="text-xl font-black text-slate-800">GlobalTech</h3>
                        <h3 class="text-xl font-black text-slate-800">Nebula AI</h3>
                        <h3 class="text-xl font-black text-slate-800">FutureScale</h3>
                        <h3 class="text-xl font-black text-slate-800">Orbital</h3>
                    </div>
                </div>
            </div>

            <!-- Features Grid -->
            <div class="py-32 px-6 bg-white">
                <div class="max-w-6xl mx-auto">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div class="space-y-4">
                            <div class="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg></div>
                            <h3 class="text-2xl font-black text-slate-900">Agentes Autônomos</h3>
                            <p class="text-slate-500 leading-relaxed">Nossos agentes não apenas respondem, eles agem. Configure fluxos de trabalho que executam tarefas complexas 24/7.</p>
                        </div>
                        <div class="space-y-4">
                            <div class="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                            <h3 class="text-2xl font-black text-slate-900">Segurança Enterprise</h3>
                            <p class="text-slate-500 leading-relaxed">Seus dados nunca saem do ambiente seguro. Compliance total com GDPR e LGPD, com auditoria em tempo real.</p>
                        </div>
                        <div class="space-y-4">
                            <div class="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg></div>
                            <h3 class="text-2xl font-black text-slate-900">Analytics Preditivo</h3>
                            <p class="text-slate-500 leading-relaxed">Antecipe tendências de mercado com modelos treinados especificamente no histórico da sua empresa.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- How it Works (New) -->
            <div class="py-32 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
                <!-- Background Pattern -->
                <div class="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(#6366f1 1px, transparent 1px); background-size: 32px 32px;"></div>
                
                <div class="max-w-7xl mx-auto px-6 relative z-10">
                    <div class="text-center mb-20">
                        <span class="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-4 block">Workflow Simplificado</span>
                        <h2 class="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">De zero a autonomia em minutos</h2>
                        <p class="text-xl text-slate-500 max-w-2xl mx-auto">Eliminamos a complexidade da implementação de IA. Sua operação rodando sozinha em três etapas.</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        <!-- Connecting Line (Desktop) -->
                        <div class="hidden md:block absolute top-16 left-[20%] right-[20%] h-1 bg-gradient-to-r from-indigo-100 via-purple-100 to-emerald-100 rounded-full"></div>
                        
                        <!-- Step 1 -->
                        <div class="relative group h-full">
                            <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative z-10 hover:-translate-y-2 transition-transform duration-500 h-full flex flex-col items-center text-center">
                                <div class="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                    <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                </div>
                                <div class="absolute top-8 right-8 text-6xl font-black text-slate-100 -z-10 select-none group-hover:text-indigo-50 transition-colors">01</div>
                                
                                <h3 class="text-2xl font-black text-slate-900 mb-4">Conexão Segura</h3>
                                <p class="text-slate-500 leading-relaxed">Integre suas fontes de dados (CRM, ERP, Docs) através de nossa API criptografada. O sistema mapeia sua estrutura em segundos.</p>
                            </div>
                        </div>

                        <!-- Step 2 -->
                        <div class="relative group h-full">
                            <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative z-10 hover:-translate-y-2 transition-transform duration-500 h-full flex flex-col items-center text-center">
                                <div class="w-20 h-20 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                    <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                                </div>
                                <div class="absolute top-8 right-8 text-6xl font-black text-slate-100 -z-10 select-none group-hover:text-purple-50 transition-colors">02</div>
                                
                                <h3 class="text-2xl font-black text-slate-900 mb-4">Treino Cognitivo</h3>
                                <p class="text-slate-500 leading-relaxed">Selecione agentes especializados. Eles absorvem o contexto da sua empresa e aprendem seus fluxos de trabalho instantaneamente.</p>
                            </div>
                        </div>

                        <!-- Step 3 -->
                        <div class="relative group h-full">
                            <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative z-10 hover:-translate-y-2 transition-transform duration-500 h-full flex flex-col items-center text-center">
                                <div class="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                    <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <div class="absolute top-8 right-8 text-6xl font-black text-slate-100 -z-10 select-none group-hover:text-emerald-50 transition-colors">03</div>
                                
                                <h3 class="text-2xl font-black text-slate-900 mb-4">Execução Autônoma</h3>
                                <p class="text-slate-500 leading-relaxed">Defina as regras de engajamento e assista enquanto a ETHRA executa tarefas, toma decisões e gera relatórios em tempo real.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Testimonials (New) -->
            <div class="py-24 px-6 bg-white">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4">Líderes que confiam</h2>
                        <p class="text-slate-500">Veja o impacto real da ETHRA em organizações de alta performance.</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <!-- Review 1 -->
                        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                            <div class="flex text-amber-400 mb-4 text-sm">★★★★★</div>
                            <p class="text-slate-600 mb-6 font-medium leading-relaxed text-sm">"A ETHRA reduziu nosso tempo de resposta ao cliente em 85%. É como ter uma equipe extra trabalhando 24/7 sem pausas."</p>
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">MC</div>
                                <div>
                                    <div class="font-bold text-slate-900 text-sm">Mariana Costa</div>
                                    <div class="text-[10px] font-bold text-slate-400 uppercase">COO, FinTech Solutions</div>
                                </div>
                            </div>
                        </div>
                        <!-- Review 2 -->
                        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                            <div class="flex text-amber-400 mb-4 text-sm">★★★★★</div>
                            <p class="text-slate-600 mb-6 font-medium leading-relaxed text-sm">"A capacidade de análise preditiva nos ajudou a evitar uma crise de estoque. O ROI foi imediato e impressionante."</p>
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">RA</div>
                                <div>
                                    <div class="font-bold text-slate-900 text-sm">Roberto Almeida</div>
                                    <div class="text-[10px] font-bold text-slate-400 uppercase">Dir. Operações, VarejoX</div>
                                </div>
                            </div>
                        </div>
                        <!-- Review 3 -->
                        <div class="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                            <div class="flex text-amber-400 mb-4 text-sm">★★★★★</div>
                            <p class="text-slate-600 mb-6 font-medium leading-relaxed text-sm">"Segurança era nossa maior preocupação. A arquitetura isolada da ETHRA nos deu a confiança necessária para escalar."</p>
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs">CM</div>
                                <div>
                                    <div class="font-bold text-slate-900 text-sm">Carla Mendes</div>
                                    <div class="text-[10px] font-bold text-slate-400 uppercase">CTO, HealthCorp</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- FAQ Section -->
            <div class="py-24 px-6 bg-slate-50 border-t border-slate-100">
                <div class="max-w-4xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4">Perguntas Frequentes</h2>
                        <p class="text-slate-500">Tudo o que precisa saber sobre a plataforma ETHRA.</p>
                    </div>
                    
                    <div class="space-y-4">
                        ${[
                            { q: 'Como a ETHRA garante a segurança dos meus dados?', a: 'Utilizamos criptografia de ponta a ponta (AES-256) e ambientes isolados (Single-Tenant) para cada cliente. Seus dados nunca são utilizados para treinar modelos públicos e possuímos certificação SOC2 Type II.' },
                            { q: 'Posso integrar com meu CRM atual?', a: 'Sim! A ETHRA possui integrações nativas one-click com Salesforce, HubSpot, Pipedrive e Microsoft Dynamics. Também oferecemos uma API RESTful robusta e Webhooks para conexões personalizadas com sistemas legados.' },
                            { q: 'Os agentes funcionam 24 horas por dia?', a: 'Absolutamente. Nossos agentes autônomos operam ininterruptamente (24/7/365), monitorando, analisando e executando tarefas conforme suas configurações, sem necessidade de supervisão humana constante.' },
                            { q: 'Qual a diferença entre a ETHRA e o ChatGPT?', a: 'Enquanto o ChatGPT é um assistente de chat generalista, a ETHRA é uma plataforma de agentes autônomos especializados que têm acesso às suas ferramentas corporativas, memória de longo prazo e capacidade de executar ações complexas (não apenas gerar texto).' },
                            { q: 'Existe um período de teste gratuito?', a: 'Oferecemos um plano Starter acessível e demonstrações guiadas para empresas Enterprise. Para implementações complexas, disponibilizamos um ambiente de Sandbox gratuito por 14 dias.' }
                        ].map((faq, i) => `
                            <div class="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
                                <button onclick="toggleFaq(${i})" class="w-full flex justify-between items-center p-6 text-left focus:outline-none">
                                    <span class="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">${faq.q}</span>
                                    <div id="faq-icon-${i}" class="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 transition-all duration-300 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </button>
                                <div id="faq-content-${i}" class="max-h-0 overflow-hidden transition-all duration-300 ease-in-out">
                                    <div class="px-6 pb-6 text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-4">
                                        ${faq.a}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <footer class="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-sm">
                <div class="max-w-6xl mx-auto px-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
                        <!-- Brand Column (2 cols) -->
                        <div class="lg:col-span-2">
                            <div class="flex items-center gap-3 text-xl font-black tracking-tighter text-white mb-4">
                                <img src="logo%20coruja%20gradiente.png" class="w-6 h-6 rounded-lg" alt="ETHRA Logo">
                                ETHRA
                            </div>
                            <p class="text-slate-500 text-xs leading-relaxed mb-6 max-w-xs">
                                Inteligência artificial autônoma para empresas que lideram o futuro.
                            </p>
                            <div class="flex gap-3">
                                <!-- Social Icons -->
                                <a href="#" class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                                </a>
                                <a href="#" class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                                </a>
                                <a href="#" class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                </a>
                            </div>
                        </div>

                        <!-- Links Columns -->
                        <div>
                            <h4 class="text-white font-bold mb-4 text-xs uppercase tracking-wider">Produto</h4>
                            <ul class="space-y-2 text-xs">
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Agentes</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Workflows</a></li>
                                <li><a href="painel ads.html" class="hover:text-indigo-400 transition-colors">Painel Ads</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Integrações</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Preços</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-white font-bold mb-4 text-xs uppercase tracking-wider">Empresa</h4>
                            <ul class="space-y-2 text-xs">
                                <li><a href="sobre.html" target="_blank" class="hover:text-indigo-400 transition-colors">Sobre Nós</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Carreiras</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Blog</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Contato</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-white font-bold mb-4 text-xs uppercase tracking-wider">Recursos</h4>
                            <ul class="space-y-2 text-xs">
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Documentação</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">API Reference</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Comunidade</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Status</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-white font-bold mb-4 text-xs uppercase tracking-wider">Legal</h4>
                            <ul class="space-y-2 text-xs">
                                <li><button onclick="toggleTerms()" class="hover:text-indigo-400 transition-colors text-left">Termos</button></li>
                                <li><button onclick="togglePrivacy()" class="hover:text-indigo-400 transition-colors text-left">Privacidade</button></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Cookies</a></li>
                                <li><a href="#" class="hover:text-indigo-400 transition-colors">Segurança</a></li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                        <span class="font-medium text-slate-500">© 2026 ETHRA Inc.</span>
                        <div class="flex gap-6 font-medium">
                            <a href="#" class="hover:text-white transition-colors">Português (PT)</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    `;
}

function toggleTerms() {
    state.showTerms = !state.showTerms;
    render();
}

function togglePrivacy() {
    state.showPrivacy = !state.showPrivacy;
    render();
}

function toggleEcosystem() {
    state.showEcosystem = !state.showEcosystem;
    render();
}

function renderTermsModal() {
    if (!state.showTerms) return '';
    return `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col animate-slide-up">
                <div class="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 class="text-xl font-black text-slate-900">Termos de Uso</h3>
                    <button onclick="toggleTerms()" class="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div class="p-8 overflow-y-auto text-sm text-slate-600 leading-relaxed space-y-4">
                    <p><strong>1. Aceitação dos Termos</strong><br>Ao acessar e usar a plataforma ETHRA, você concorda em cumprir e ficar vinculado aos seguintes termos e condições de uso.</p>
                    <p><strong>2. Uso da Licença</strong><br>É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site ETHRA, apenas para visualização transitória pessoal e não comercial.</p>
                    <p><strong>3. Isenção de Responsabilidade</strong><br>Os materiais no site da ETHRA são fornecidos 'como estão'. A ETHRA não oferece garantias, expressas ou implícitas.</p>
                    <p><strong>4. Limitações</strong><br>Em nenhum caso a ETHRA ou seus fornecedores serão responsáveis por quaisquer danos decorrentes do uso ou da incapacidade de usar os materiais em ETHRA.</p>
                </div>
                <div class="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
                    <button onclick="toggleTerms()" class="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-lg hover:bg-indigo-700 transition-all">Entendido</button>
                </div>
            </div>
        </div>
    `;
}

function renderPrivacyModal() {
    if (!state.showPrivacy) return '';
    return `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col animate-slide-up">
                <div class="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 class="text-xl font-black text-slate-900">Política de Privacidade</h3>
                    <button onclick="togglePrivacy()" class="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div class="p-8 overflow-y-auto text-sm text-slate-600 leading-relaxed space-y-4">
                    <p><strong>1. Coleta de Dados</strong><br>Coletamos informações essenciais para o funcionamento dos agentes de IA, incluindo dados de uso e interações na plataforma.</p>
                    <p><strong>2. Uso das Informações</strong><br>As informações são utilizadas exclusivamente para treinar e personalizar os modelos de IA para sua empresa. Não compartilhamos dados com terceiros.</p>
                    <p><strong>3. Segurança</strong><br>Implementamos medidas de segurança de nível empresarial para proteger seus dados contra acesso não autorizado.</p>
                    <p><strong>4. Seus Direitos</strong><br>Você tem o direito de solicitar o acesso, correção ou exclusão de seus dados pessoais a qualquer momento.</p>
                </div>
                <div class="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
                    <button onclick="togglePrivacy()" class="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-lg hover:bg-indigo-700 transition-all">Entendido</button>
                </div>
            </div>
        </div>
    `;
}

function renderEcosystemModal() {
    if (!state.showEcosystem) return '';
    return `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col animate-slide-up">
                <div class="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                        <h3 class="text-xl font-black text-slate-900">Ecossistema de Integrações</h3>
                        <p class="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1">Conecte a ETHRA às suas ferramentas favoritas</p>
                    </div>
                    <button onclick="toggleEcosystem()" class="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div class="p-8 overflow-y-auto bg-slate-50/30">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <!-- Card 1 -->
                        <div class="bg-white p-6 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-lg transition-all group cursor-pointer">
                            <div class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
                            </div>
                            <h4 class="font-bold text-slate-900 mb-1">CRM Connect</h4>
                            <p class="text-xs text-slate-500 leading-relaxed">Sincronização bidirecional com Salesforce, HubSpot e Pipedrive.</p>
                        </div>
                        <!-- Card 2 -->
                        <div class="bg-white p-6 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-lg transition-all group cursor-pointer">
                            <div class="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                            </div>
                            <h4 class="font-bold text-slate-900 mb-1">ERP Enterprise</h4>
                            <p class="text-xs text-slate-500 leading-relaxed">Integração nativa com SAP, Oracle e Microsoft Dynamics.</p>
                        </div>
                        <!-- Card 3 -->
                        <div class="bg-white p-6 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-lg transition-all group cursor-pointer">
                            <div class="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                            </div>
                            <h4 class="font-bold text-slate-900 mb-1">Canais de Comunicação</h4>
                            <p class="text-xs text-slate-500 leading-relaxed">Slack, Microsoft Teams, WhatsApp Business API e Email.</p>
                        </div>
                    </div>
                </div>
                <div class="p-6 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
                    <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mais de 50 integrações disponíveis</span>
                    <button onclick="toggleEcosystem()" class="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-lg hover:bg-indigo-700 transition-all">Fechar</button>
                </div>
            </div>
        </div>
    `;
}

function toggleAuthMode() {
    state.authMode = state.authMode === 'login' ? 'register' : 'login';
    render();
}

function renderAuth() {
    const isLogin = state.authMode === 'login';
    return `
        <div class="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            <!-- Background Elements -->
            <div class="absolute top-0 left-0 w-full h-full bg-slate-50 -z-20"></div>
            <div class="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[100px] -z-10"></div>
            <div class="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px] -z-10"></div>

            <div class="bg-white flex rounded-[2.5rem] shadow-2xl w-full max-w-[1000px] overflow-hidden border border-slate-100 animate-slide-up min-h-[600px]">
                
                <!-- Left Side: Form -->
                <div class="w-full lg:w-1/2 p-12 flex flex-col justify-center relative">
                    <button onclick="navigate('landing')" class="absolute top-8 left-8 text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7 7-7"></path></svg> Voltar
                    </button>
                    <div class="mb-10">
                        <div class="flex items-center gap-2 text-xl font-black tracking-tighter mb-8 text-slate-900">
                            <img src="logo%20coruja%20gradiente.png" class="w-8 h-8 rounded-lg shadow-md object-cover" alt="ETHRA Logo">
                            ETHRA
                        </div>
                        <h2 class="text-3xl font-black text-slate-900 mb-2">${isLogin ? 'Bem-vindo de volta.' : 'Comece a sua jornada.'}</h2>
                        <p class="text-slate-400 font-medium text-sm">${isLogin ? 'Insira as suas credenciais para aceder ao painel.' : 'Crie uma conta para a sua organização.'}</p>
                    </div>

                    <div class="space-y-5">
                        ${!isLogin ? `
                            <div class="grid grid-cols-2 gap-4">
                                <div class="space-y-1.5">
                                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Nome</label>
                                    <input type="text" id="auth-name" placeholder="João Silva" class="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-semibold text-sm text-slate-700">
                                </div>
                                <div class="space-y-1.5">
                                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Empresa</label>
                                    <input type="text" id="auth-company" placeholder="Acme Inc." class="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-semibold text-sm text-slate-700">
                                </div>
                            </div>
                        ` : ''}
                        
                        <div class="space-y-1.5">
                            <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Email Corporativo</label>
                            <input type="email" id="login-email" placeholder="gestor@empresa.com" class="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-semibold text-sm text-slate-700">
                        </div>
                        
                        <div class="space-y-1.5">
                            <div class="flex justify-between items-center px-2">
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                                ${isLogin ? '<a href="#" class="text-[10px] font-bold text-indigo-600 hover:underline">Esqueceu-se?</a>' : ''}
                            </div>
                            <input type="password" id="auth-password" placeholder="••••••••" class="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-semibold text-sm text-slate-700">
                        </div>

                        <button onclick="login()" class="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.01] active:scale-[0.99] transition-all mt-2 text-sm">
                            ${isLogin ? 'Entrar na Plataforma' : 'Criar Conta Gratuita'}
                        </button>

                        <div class="relative py-4">
                            <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-100"></div></div>
                            <div class="relative flex justify-center text-xs uppercase"><span class="bg-white px-2 text-slate-300 font-bold">Ou continue com</span></div>
                        </div>

                        <div class="grid grid-cols-2 gap-3">
                            <button class="flex items-center justify-center gap-2 px-4 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all text-xs font-bold text-slate-600">
                                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                                Google
                            </button>
                            <button class="flex items-center justify-center gap-2 px-4 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all text-xs font-bold text-slate-600">
                                <svg class="w-4 h-4 text-slate-900" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                                GitHub
                            </button>
                        </div>
                    </div>

                    <div class="mt-8 text-center">
                        <p class="text-xs font-medium text-slate-400">
                            ${isLogin ? 'Ainda não tem conta?' : 'Já tem uma conta?'} 
                            <button onclick="toggleAuthMode()" class="text-indigo-600 font-bold hover:underline ml-1">${isLogin ? 'Criar agora' : 'Fazer login'}</button>
                        </p>
                    </div>
                </div>

                <!-- Right Side: Visuals -->
                <div class="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
                    <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                    <div class="absolute inset-0 bg-gradient-to-br from-indigo-600/90 to-purple-900/90 mix-blend-multiply"></div>
                    
                    <div class="relative z-10 p-12 text-white max-w-md">
                        <div class="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20 shadow-2xl">
                            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        </div>
                        <h3 class="text-3xl font-bold mb-4 leading-tight">Inteligência que escala o seu negócio.</h3>
                        <p class="text-indigo-100 leading-relaxed mb-8">Junte-se a mais de 4.000 empresas que utilizam a ETHRA para automatizar decisões estratégicas e operacionais.</p>
                        
                        <div class="flex items-center gap-4">
                            <div class="flex -space-x-3">
                                <img src="https://i.pravatar.cc/100?img=1" class="w-10 h-10 rounded-full border-2 border-indigo-900" alt="">
                                <img src="https://i.pravatar.cc/100?img=5" class="w-10 h-10 rounded-full border-2 border-indigo-900" alt="">
                                <img src="https://i.pravatar.cc/100?img=8" class="w-10 h-10 rounded-full border-2 border-indigo-900" alt="">
                            </div>
                            <div class="text-xs font-bold text-indigo-200">
                                <span class="text-white">4.8/5</span> de satisfação
                            </div>
                        </div>
                    </div>

                    <!-- Decorative Circles -->
                    <div class="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl"></div>
                    <div class="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl"></div>
                </div>
            </div>
        </div>
    `;
}

function renderSidebar() {
    const navItem = (label, icon, page, badge = null) => {
        const isActive = state.page === page;
        const baseClasses = "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 font-bold text-xs group relative overflow-hidden";
        const activeClasses = "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/20";
        const inactiveClasses = "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent";
        
        return `
            <button onclick="navigate('${page}')" class="${baseClasses} ${isActive ? activeClasses : inactiveClasses}">
                ${isActive ? `
                    <div class="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-50"></div>
                    <div class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white/40 rounded-r-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                ` : ''}
                <svg class="w-5 h-5 relative z-10 ${isActive ? 'text-white drop-shadow-md' : 'text-slate-500 group-hover:text-indigo-400 transition-colors'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"></path></svg>
                <span class="relative z-10">${label}</span>
                ${badge ? `<span class="ml-auto relative z-10 bg-indigo-500/20 border border-indigo-500/30 text-indigo-200 text-[9px] px-2 py-0.5 rounded-full shadow-sm">${badge}</span>` : ''}
            </button>
        `;
    };

    return `
        <aside class="w-72 bg-[#0B1121] h-screen flex flex-col border-r border-slate-800/50 relative z-20 shrink-0 transition-all duration-300 shadow-2xl">
            <!-- Decorative Background Elements -->
            <div class="absolute top-0 left-0 w-full h-96 bg-indigo-500/5 blur-[100px] pointer-events-none"></div>
            <div class="absolute bottom-0 right-0 w-full h-96 bg-purple-500/5 blur-[100px] pointer-events-none"></div>

            <!-- Logo -->
            <div class="p-8 pb-8 relative z-10">
                <div class="flex items-center gap-3 text-2xl font-black tracking-tighter text-white cursor-pointer" onclick="navigate('dashboard')">
                    <img src="logo%20coruja%20gradiente.png" class="w-10 h-10 rounded-xl shadow-lg shadow-indigo-500/20 border border-white/10 object-cover transition-transform hover:scale-105" alt="ETHRA Logo">
                    <span class="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">ETHRA</span>
                </div>
            </div>

            <!-- Navigation -->
            <div class="flex-grow overflow-y-auto px-4 space-y-8 no-scrollbar relative z-10">
                <!-- Section: Visão Geral -->
                <div>
                    <div class="text-[10px] font-extrabold text-slate-500/80 uppercase tracking-[0.2em] mb-3 px-4">Visão Geral</div>
                    <nav class="space-y-1.5">
                        ${navItem('Painel Central', 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z', 'dashboard')}
                        ${navItem('Notificações', 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', 'notifications', state.notifications.filter(n => !n.read).length || null)}
                        ${navItem('Relatórios', 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', 'reports')}
                    </nav>
                </div>

                <!-- Section: Inteligência -->
                <div>
                    <div class="text-[10px] font-extrabold text-slate-500/80 uppercase tracking-[0.2em] mb-3 px-4">Inteligência</div>
                    <nav class="space-y-1.5">
                        ${navItem('Agentes IA', 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z', 'agents')}
                        ${navItem('Base Cognitiva', 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', 'knowledge')}
                        ${navItem('Fluxos', 'M13 10V3L4 14h7v7l9-11h-7z', 'workflows')}
                    </nav>
                </div>

                <!-- Section: Sistema -->
                <div>
                    <div class="text-[10px] font-extrabold text-slate-500/80 uppercase tracking-[0.2em] mb-3 px-4">Sistema</div>
                    <nav class="space-y-1.5">
                        ${navItem('Membros', 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', 'team')}
                        ${navItem('Integrações', 'M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z', 'integrations')}
                        ${navItem('Configurações', 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', 'settings')}
                    </nav>
                </div>
            </div>

            <!-- Footer -->
            <div class="p-4 mt-auto border-t border-slate-800/50 relative z-10 bg-[#0B1121]/50 backdrop-blur-md">
                <!-- Usage Widget -->
                <div class="bg-gradient-to-br from-slate-800/40 to-slate-900/40 p-4 rounded-2xl mb-4 border border-white/5 shadow-inner relative overflow-hidden group">
                    <div class="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div class="flex justify-between items-center mb-2 relative z-10">
                        <span class="text-[9px] font-black text-slate-400 uppercase">Tokens Mensais</span>
                        <span class="text-[9px] font-bold text-white">84%</span>
                    </div>
                    <div class="h-1.5 bg-slate-700/50 rounded-full overflow-hidden relative z-10">
                        <div class="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[84%] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                    </div>
                    <p class="text-[9px] text-slate-500 mt-2 relative z-10">Renova em 4 dias</p>
                </div>

                <!-- User Profile -->
                <div class="flex items-center gap-3 px-1 group/profile">
                    <div onclick="navigate('profile')" class="flex items-center gap-3 flex-grow cursor-pointer">
                        <div class="relative">
                            ${
                                state.user && state.user.avatar
                                ? `<img src="${state.user.avatar}" class="w-10 h-10 rounded-full object-cover shadow-lg border-2 border-slate-800 group-hover/profile:border-indigo-500 transition-colors" alt="User Avatar">`
                                : `<div class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-lg border-2 border-slate-800 group-hover/profile:border-indigo-500 transition-colors">
                                    ${state.user ? state.user.name.charAt(0).toUpperCase() : 'U'}
                                </div>`
                            }
                            <div class="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
                        </div>
                        <div class="flex-grow min-w-0">
                            <p class="text-xs font-bold text-white truncate group-hover/profile:text-indigo-400 transition-colors">${state.user ? state.user.name : 'Utilizador'}</p>
                            <p class="text-[10px] text-slate-500 truncate group-hover/profile:text-slate-400 transition-colors">${state.company.name}</p>
                        </div>
                    </div>
                    <button onclick="logout()" class="text-slate-500 hover:text-red-400 hover:bg-white/5 transition-all p-2 rounded-xl" title="Sair">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                    </button>
                </div>
            </div>
        </aside>
    `;
}

function renderPlaceholder() {
    return `
        <div class="flex flex-col items-center justify-center h-full text-center p-10 animate-slide-up">
            <div class="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
            </div>
            <h2 class="text-2xl font-black text-slate-900 mb-2">Em Desenvolvimento</h2>
            <p class="text-slate-400 font-medium max-w-md">Esta funcionalidade estará disponível na próxima atualização do sistema ETHRA.</p>
            <button onclick="navigate('dashboard')" class="mt-8 text-indigo-600 font-bold text-sm hover:underline">Voltar ao Painel</button>
        </div>
    `;
}

function renderDashboard() {
    const today = new Date().toLocaleDateString('pt-PT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    return `
        <div class="p-10 max-w-[1500px] mx-auto w-full animate-slide-up">
            <!-- Header -->
            <header class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight">Comando Operacional</h2>
                    <p class="text-slate-400 font-medium mt-1">Bem-vindo de volta, ${state.user.name.split(' ')[0]}. Aqui está a sua visão geral.</p>
                    <div class="mt-4 flex items-center gap-4 text-[10px] font-bold text-slate-400">
                        <div class="flex items-center gap-2"><div class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> API Estável</div>
                        <div class="w-px h-3 bg-slate-200"></div>
                        <div class="flex items-center gap-2"><div class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> Base de Dados Online</div>
                    </div>
                </div>
                <div class="flex items-center gap-3 w-full md:w-auto">
                    <div class="relative flex-grow md:flex-grow-0">
                        <input type="text" placeholder="Procurar agente, relatório ou ação..." class="w-full md:w-64 bg-white pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 outline-none focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-sm">
                        <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <button class="bg-indigo-600 text-white px-5 py-3 rounded-xl font-bold text-xs shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                        <span class="hidden sm:inline">Nova Ação</span>
                    </button>
                </div>
            </header>

            <!-- Quick Actions -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <button class="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all flex items-center gap-3 group text-left">
                    <div class="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    </div>
                    <div>
                        <div class="text-[10px] font-black text-slate-400 uppercase tracking-wider">Relatórios</div>
                        <div class="text-xs font-bold text-slate-700 group-hover:text-indigo-600">Exportar PDF</div>
                    </div>
                </button>
                <button onclick="navigate('settings')" class="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all flex items-center gap-3 group text-left">
                    <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                    </div>
                    <div>
                        <div class="text-[10px] font-black text-slate-400 uppercase tracking-wider">Equipa</div>
                        <div class="text-xs font-bold text-slate-700 group-hover:text-purple-600">Gerir Acessos</div>
                    </div>
                </button>
                <button class="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all flex items-center gap-3 group text-left">
                    <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                        <div class="text-[10px] font-black text-slate-400 uppercase tracking-wider">Sistema</div>
                        <div class="text-xs font-bold text-slate-700 group-hover:text-emerald-600">Verificar Saúde</div>
                    </div>
                </button>
                <button onclick="navigate('knowledge')" class="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all flex items-center gap-3 group text-left">
                    <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                    </div>
                    <div>
                        <div class="text-[10px] font-black text-slate-400 uppercase tracking-wider">Dados</div>
                        <div class="text-xs font-bold text-slate-700 group-hover:text-amber-600">Atualizar Base</div>
                    </div>
                </button>
            </div>

            <!-- KPI Grid -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                ${renderKpiCard('Receita Estimada', 'R$ 24.2M', '+12.5%', true, 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08 .402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', 'M0 15 Q10 18 20 12 T40 5', 0)}
                ${renderKpiCard('Custo de Operação', 'R$ 1.1M', '-4.2%', false, 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', 'M0 5 Q10 2 20 8 T40 15', 100)}
                ${renderKpiCard('Tokens Processados', '842.1K', '+28%', true, 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z', 'M0 18 Q10 15 20 10 T40 2', 200)}
                ${renderKpiCard('Decisões Agendadas', '14', 'Estável', null, 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4', 'M0 10 H40', 300)}
            </div>

            <!-- New Widgets Row -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                <!-- Forecast Widget -->
                <div class="premium-card p-6 rounded-[2rem] bg-slate-900 text-white relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 mix-blend-lighten opacity-30"></div>
                    <div class="relative z-10">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="p-2 bg-white/10 rounded-lg text-indigo-300">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                            </div>
                            <h3 class="text-[10px] font-black text-indigo-300 uppercase tracking-[0.2em]">Previsão IA (Q2)</h3>
                        </div>
                        <p class="text-3xl font-black text-white tracking-tight mb-2">R$ 28.5M</p>
                        <p class="text-xs font-bold text-emerald-400 flex items-center gap-1">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
                            +17.8% vs Q1 (Estimado)
                        </p>
                        <p class="text-[10px] text-slate-400 mt-4 leading-relaxed">Baseado na análise de pipeline de vendas e sazonalidade de mercado. Confiança do modelo: 92%.</p>
                    </div>
                </div>
                <!-- Budget Allocation Widget -->
                <div class="premium-card p-6 rounded-[2rem]">
                    <div class="flex items-center gap-3 mb-6">
                        <div class="p-2 bg-slate-100 rounded-lg text-slate-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.59 7.41l-7.18 7.18-3.42-3.42-5.59 5.59"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7h6v6"></path></svg>
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Alocação de Verba</h3>
                    </div>
                    <div class="relative w-32 h-32 mx-auto mb-4 flex items-center justify-center">
                        <div class="absolute inset-0 rounded-full" style="background: conic-gradient(from 0deg, #4f46e5 0% 45%, #8b5cf6 45% 80%, #10b981 80% 95%, #e5e7eb 95% 100%);"></div>
                        <div class="w-20 h-20 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                            <span class="text-xl font-black text-slate-900">100%</span>
                            <span class="text-[9px] font-bold text-slate-400 uppercase">Total</span>
                        </div>
                    </div>
                    <div class="space-y-1 text-xs font-bold">
                        <div class="flex justify-between items-center"><span class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-indigo-600"></span>Google Ads</span><span class="text-slate-500">45%</span></div>
                        <div class="flex justify-between items-center"><span class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-purple-500"></span>Meta Ads</span><span class="text-slate-500">35%</span></div>
                        <div class="flex justify-between items-center"><span class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>LinkedIn Ads</span><span class="text-slate-500">15%</span></div>
                        <div class="flex justify-between items-center"><span class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-slate-300"></span>Outros</span><span class="text-slate-500">5%</span></div>
                    </div>
                </div>
                <!-- Critical Tasks Widget -->
                <div class="premium-card p-6 rounded-[2rem]">
                    <div class="flex items-center gap-3 mb-6">
                        <div class="p-2 bg-slate-100 rounded-lg text-slate-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tarefas Críticas</h3>
                    </div>
                    <div class="space-y-3">
                        <div class="flex items-center gap-3 p-3 bg-amber-50/50 border-l-4 border-amber-400 rounded-lg">
                            <div class="flex-grow">
                                <p class="text-[11px] font-bold text-slate-800">Revisar orçamento de campanha</p>
                                <p class="text-[9px] text-slate-500">Vencimento: Amanhã</p>
                            </div>
                            <button class="p-2 rounded-lg hover:bg-slate-100 text-slate-400"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></button>
                        </div>
                        <div class="flex items-center gap-3 p-3 bg-red-50/50 border-l-4 border-red-500 rounded-lg">
                            <div class="flex-grow">
                                <p class="text-[11px] font-bold text-slate-800">API do Salesforce desconectada</p>
                                <p class="text-[9px] text-slate-500">Vencimento: Imediato</p>
                            </div>
                            <button class="p-2 rounded-lg hover:bg-slate-100 text-slate-400"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></button>
                        </div>
                         <div class="flex items-center gap-3 p-3 bg-slate-50/50 border-l-4 border-slate-300 rounded-lg">
                            <div class="flex-grow">
                                <p class="text-[11px] font-bold text-slate-800">Aprovar relatório mensal</p>
                                <p class="text-[9px] text-slate-500">Vencimento: 3 dias</p>
                            </div>
                            <button class="p-2 rounded-lg hover:bg-slate-100 text-slate-400"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <!-- Left Column: Analytics & Agents -->
                <div class="lg:col-span-2 space-y-8">
                    
                    <!-- New: Performance Chart -->
                    <div class="premium-card p-8 rounded-[2rem]">
                        <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                            <div>
                                <h3 class="text-lg font-black text-slate-900">Performance Global</h3>
                                <div class="flex items-center gap-2 mt-1">
                                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <p class="text-[11px] font-bold text-slate-400">Sistema Operacional • Atualizado agora</p>
                                </div>
                            </div>
                            <div class="flex bg-slate-50 p-1 rounded-xl">
                                <button class="px-4 py-2 rounded-lg bg-white text-indigo-600 text-[10px] font-black uppercase tracking-wide shadow-sm transition-all">Eficiência</button>
                                <button class="px-4 py-2 rounded-lg text-slate-400 hover:text-slate-600 text-[10px] font-black uppercase tracking-wide transition-all">Latência</button>
                                <button class="px-4 py-2 rounded-lg text-slate-400 hover:text-slate-600 text-[10px] font-black uppercase tracking-wide transition-all">Erros</button>
                            </div>
                        </div>
                        
                        <div class="relative h-64 w-full mb-6">
                            <!-- Grid Lines -->
                            <div class="absolute inset-0 flex flex-col justify-between text-[9px] text-slate-300 font-bold">
                                <div class="border-b border-slate-100 w-full h-0"></div>
                                <div class="border-b border-slate-100 w-full h-0"></div>
                                <div class="border-b border-slate-100 w-full h-0"></div>
                                <div class="border-b border-slate-100 w-full h-0"></div>
                                <div class="border-b border-slate-100 w-full h-0"></div>
                            </div>
                            
                            <!-- Bars -->
                            <div class="absolute inset-0 flex items-end justify-between gap-2 px-2 z-10">
                                ${[35, 55, 45, 70, 60, 85, 95, 75, 65, 80, 90, 100, 85, 70, 60, 75, 90, 95, 80, 70, 60, 50, 65, 80].map((h, i) => `
                                    <div class="w-full bg-indigo-50 rounded-t-sm relative group flex flex-col justify-end overflow-hidden hover:bg-indigo-100 transition-colors cursor-crosshair">
                                        <div class="w-full bg-indigo-600 absolute bottom-0 rounded-t-sm transition-all duration-500 group-hover:bg-indigo-500" style="height: ${h * 0.6}%"></div>
                                    <!-- Tooltip -->
                                    <div class="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-[9px] font-bold py-1 px-2 rounded transition-opacity whitespace-nowrap pointer-events-none">
                                        ${h}%
                                    </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-8">
                            <span>00:00</span>
                            <span>06:00</span>
                            <span>12:00</span>
                            <span>18:00</span>
                            <span>23:59</span>
                        </div>

                        <!-- Summary Stats -->
                        <div class="grid grid-cols-3 gap-4 border-t border-slate-50 pt-6">
                            <div class="text-center md:text-left">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Média de Resposta</p>
                                <p class="text-xl font-black text-slate-900">24ms <span class="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-1.5 py-0.5 rounded ml-1">-12%</span></p>
                            </div>
                            <div class="text-center md:text-left border-l border-slate-50 pl-4">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Requests</p>
                                <p class="text-xl font-black text-slate-900">1.2M <span class="text-[10px] text-indigo-500 font-bold bg-indigo-50 px-1.5 py-0.5 rounded ml-1">+5%</span></p>
                            </div>
                            <div class="text-center md:text-left border-l border-slate-50 pl-4">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Taxa de Erro</p>
                                <p class="text-xl font-black text-slate-900">0.02% <span class="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-1.5 py-0.5 rounded ml-1">Estável</span></p>
                            </div>
                        </div>
                    </div>

                    <!-- Heatmap Widget -->
                    <div class="premium-card p-8 rounded-[2rem]">
                        <div class="flex justify-between items-center mb-8">
                            <div>
                                <h3 class="text-lg font-black text-slate-900">Mapa de Calor Operacional</h3>
                                <p class="text-[11px] font-bold text-slate-400 mt-1">Intensidade de processamento por hora (Últimas 24h)</p>
                            </div>
                            <div class="flex gap-3">
                                <div class="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase">
                                    <span class="w-2 h-2 rounded-sm bg-indigo-50"></span> Baixa
                                </div>
                                <div class="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase">
                                    <span class="w-2 h-2 rounded-sm bg-indigo-300"></span> Média
                                </div>
                                <div class="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase">
                                    <span class="w-2 h-2 rounded-sm bg-indigo-600"></span> Alta
                                </div>
                            </div>
                        </div>
                        
                        <div class="space-y-5">
                            <div class="flex gap-4 pl-[100px]">
                                <div class="flex-1 flex justify-between text-[9px] font-bold text-slate-300 uppercase">
                                    <span>00h</span><span>06h</span><span>12h</span><span>18h</span><span>23h</span>
                                </div>
                            </div>

                            ${Object.values(AGENTS).map(agent => {
                                const blocks = Array.from({length: 24}).map((_, i) => {
                                    const isWorkHours = i >= 8 && i <= 19;
                                    const baseIntensity = agent.load; 
                                    const timeMultiplier = isWorkHours ? 1 : 0.15;
                                    const noise = 0.8 + Math.random() * 0.4;
                                    const val = Math.min(100, Math.round(baseIntensity * timeMultiplier * noise));
                                    let color = val > 80 ? 'bg-indigo-600' : val > 60 ? 'bg-indigo-500' : val > 40 ? 'bg-indigo-400' : val > 20 ? 'bg-indigo-200' : 'bg-indigo-50';
                                    return `<div class="flex-1 h-8 rounded-md ${color} hover:scale-110 transition-transform relative group/cell"><div class="opacity-0 group-hover/cell:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-[9px] font-bold py-1 px-2 rounded pointer-events-none z-20 whitespace-nowrap shadow-xl">${i}h:00 • ${val}% Carga</div></div>`;
                                }).join('');
                                return `
                                    <div class="flex items-center gap-4">
                                        <div class="w-[100px] shrink-0">
                                            <div class="text-[10px] font-black text-slate-700 truncate">${agent.name}</div>
                                            <div class="text-[9px] font-bold text-slate-400 truncate">${agent.role}</div>
                                        </div>
                                        <div class="flex-1 flex gap-1">${blocks}</div>
                                    </div>`;
                            }).join('')}
                        </div>
                    </div>

                    <div class="flex justify-between items-center pt-4">
                        <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Agentes em Operação</h3>
                        <button class="text-[10px] font-black text-indigo-600 hover:underline bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">Gerir Frota</button>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        ${Object.entries(AGENTS).map(([id, agent], index) => `
                            <div onclick="selectAgent('${id}')" class="premium-card p-6 rounded-[2rem] cursor-pointer group flex flex-col relative overflow-hidden animate-entry" style="animation-delay: ${index * 100}ms">
                                <div class="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                                    <svg class="w-24 h-24 text-indigo-600" fill="currentColor" viewBox="0 0 24 24"><path d="${agent.icon}"></path></svg>
                                </div>
                                
                                <div class="flex justify-between items-start mb-6 relative z-10">
                                    <div class="w-12 h-12 bg-gradient-to-br ${agent.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${agent.icon}"></path></svg>
                                    </div>
                                    <div class="flex flex-col items-end">
                                        <span class="flex items-center gap-1.5 text-[9px] font-black uppercase py-1.5 px-3 rounded-lg ${agent.status === 'Idle' ? 'bg-slate-100 text-slate-500' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}">
                                            ${agent.status !== 'Idle' ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>' : ''}
                                            ${agent.status}
                                        </span>
                                    </div>
                                </div>
                                <h4 class="text-lg font-black text-slate-900 mb-1 relative z-10">${agent.name}</h4>
                                <p class="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-6 relative z-10">${agent.role}</p>
                                
                                <!-- Load Bar -->
                                <div class="mt-auto relative z-10">
                                    <div class="flex justify-between items-center mb-2">
                                        <span class="text-[9px] font-black text-slate-400 uppercase">Carga de Trabalho</span>
                                        <span class="text-[9px] font-black text-slate-900">${agent.load}%</span>
                                    </div>
                                    <div class="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div class="h-full bg-gradient-to-r ${agent.color} transition-all duration-1000 relative" style="width: ${agent.load}%">
                                            <div class="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Right Column: Infrastructure & Activity -->
                <div class="space-y-8">

                    <!-- New: Strategic Goals (OKRs) -->
                    <div class="premium-card p-6 rounded-[2rem]">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="p-2 bg-slate-100 rounded-lg text-slate-600">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            </div>
                            <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Metas Estratégicas (Q1)</h3>
                        </div>
                        <div class="space-y-5">
                            <div>
                                <div class="flex justify-between mb-1.5">
                                    <span class="text-[10px] font-bold text-slate-600">Expansão de Mercado</span>
                                    <span class="text-[10px] font-black text-indigo-600">65%</span>
                                </div>
                                <div class="h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-indigo-600 w-[65%] rounded-full"></div></div>
                            </div>
                            <div>
                                <div class="flex justify-between mb-1.5">
                                    <span class="text-[10px] font-bold text-slate-600">Retenção de Clientes</span>
                                    <span class="text-[10px] font-black text-emerald-600">88%</span>
                                </div>
                                <div class="h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-emerald-500 w-[88%] rounded-full"></div></div>
                            </div>
                            <div>
                                <div class="flex justify-between mb-1.5">
                                    <span class="text-[10px] font-bold text-slate-600">Lançamento de Produto</span>
                                    <span class="text-[10px] font-black text-amber-600">42%</span>
                                </div>
                                <div class="h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-amber-500 w-[42%] rounded-full"></div></div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- New: Infrastructure Widget -->
                    <div class="premium-card p-6 rounded-[2rem]">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="p-2 bg-slate-100 rounded-lg text-slate-600">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                            </div>
                            <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Infraestrutura</h3>
                        </div>
                        
                        <div class="space-y-5">
                            <div>
                                <div class="flex justify-between mb-2">
                                    <span class="text-[10px] font-bold text-slate-600">Núcleo CPU / Motor Neural</span>
                                    <span class="text-[10px] font-black text-indigo-600">42%</span>
                                </div>
                                <div class="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div class="h-full bg-indigo-600 w-[42%] rounded-full"></div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between mb-2">
                                    <span class="text-[10px] font-bold text-slate-600">Memória Contextual</span>
                                    <span class="text-[10px] font-black text-purple-600">78%</span>
                                </div>
                                <div class="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div class="h-full bg-purple-600 w-[78%] rounded-full"></div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between mb-2">
                                    <span class="text-[10px] font-bold text-slate-600">Latência de Rede</span>
                                    <span class="text-[10px] font-black text-emerald-600">24ms</span>
                                </div>
                                <div class="flex gap-1 h-1.5">
                                    <div class="w-1 bg-emerald-500 rounded-full h-full"></div>
                                    <div class="w-1 bg-emerald-500 rounded-full h-full"></div>
                                    <div class="w-1 bg-emerald-500 rounded-full h-full"></div>
                                    <div class="w-1 bg-emerald-200 rounded-full h-full"></div>
                                    <div class="w-1 bg-emerald-200 rounded-full h-full"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
                            <span class="text-[9px] font-bold text-slate-400">Tempo de Atividade: 99.98%</span>
                            <button class="text-[9px] font-black text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded transition-colors">Relatório Técnico</button>
                        </div>
                    </div>

                    <!-- Activity Feed -->
                    <div class="premium-card p-6 rounded-[2rem] flex flex-col flex-grow">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="p-2 bg-slate-100 rounded-lg text-slate-600">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Log de Atividade</h3>
                        </div>
                        <div class="space-y-6 relative">
                            <!-- Timeline line -->
                            <div class="absolute left-[11px] top-2 bottom-2 w-px bg-slate-100"></div>
                            
                            ${RECENT_ACTIVITIES.map((act, index) => `
                                <div class="flex gap-4 relative z-10 animate-entry" style="animation-delay: ${index * 100}ms">
                                    <div class="w-6 h-6 rounded-full bg-white border-2 border-indigo-100 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                                        <div class="w-2 h-2 rounded-full bg-indigo-500"></div>
                                    </div>
                                    <div>
                                        <div class="flex items-center gap-2 mb-0.5">
                                            <span class="text-[10px] font-black text-slate-900">${act.agent}</span>
                                            <span class="text-[9px] font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">${act.time}</span>
                                        </div>
                                        <p class="text-[11px] text-slate-500 leading-tight font-medium">${act.task}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <button class="mt-8 w-full py-3 border border-slate-100 rounded-xl text-[10px] font-black text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all flex items-center justify-center gap-2">
                            Ver Histórico Completo
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderAgentsHub() {
    return `
        <div class="p-10 max-w-[1600px] mx-auto w-full animate-slide-up">
            <div class="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                <div>
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight mb-2">Agentes de Inteligência</h2>
                    <p class="text-slate-400 font-medium">Gerencie sua força de trabalho digital autônoma.</p>
                </div>
                
                <div class="flex bg-slate-100 p-1.5 rounded-2xl">
                    <button onclick="navigate('agents')" class="px-6 py-2.5 bg-white text-slate-900 rounded-xl shadow-sm font-bold text-xs transition-all">Meus Agentes</button>
                    <button onclick="navigate('marketplace')" class="px-6 py-2.5 text-slate-500 hover:text-slate-700 rounded-xl font-bold text-xs transition-all">Loja de Modelos</button>
                </div>
            </div>

            <!-- System Status Bar -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
                <div class="bg-white p-5 rounded-2xl border border-slate-100 flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                        <div class="text-2xl font-black text-slate-900">4/4</div>
                        <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Agentes Ativos</div>
                    </div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-100 flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    </div>
                    <div>
                        <div class="text-2xl font-black text-slate-900">98.2%</div>
                        <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Eficiência Média</div>
                    </div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-100 flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    </div>
                    <div>
                        <div class="text-2xl font-black text-slate-900">1.4k</div>
                        <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tarefas Hoje</div>
                    </div>
                </div>
                <button class="bg-indigo-600 text-white p-5 rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 font-bold text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    Novo Agente
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${Object.entries(AGENTS).map(([id, agent], index) => {
                    // Mock extra stats
                    const tasks = Math.floor(Math.random() * 500) + 50;
                    const uptime = (99 + Math.random()).toFixed(1);
                    
                    return `
                    <div class="premium-card p-8 rounded-[2.5rem] group flex flex-col relative overflow-hidden hover:border-indigo-200 transition-all bg-white animate-entry" style="animation-delay: ${index * 100}ms">
                        <div class="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity transform scale-150 origin-top-right">
                            <svg class="w-40 h-40" fill="currentColor" viewBox="0 0 24 24"><path d="${agent.icon}"></path></svg>
                        </div>
                        
                        <div class="flex justify-between items-start mb-8 relative z-10">
                            <div class="w-16 h-16 bg-gradient-to-br ${agent.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300 group-hover:scale-110">
                                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${agent.icon}"></path></svg>
                            </div>
                            <div class="flex flex-col items-end gap-2">
                                <span class="flex items-center gap-1.5 text-[10px] font-black uppercase py-1.5 px-3 rounded-lg ${agent.status === 'Idle' ? 'bg-slate-100 text-slate-500' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}">
                                    ${agent.status !== 'Idle' ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>' : ''}
                                    ${agent.status}
                                </span>
                                <button class="text-slate-300 hover:text-indigo-600 transition-colors"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg></button>
                            </div>
                        </div>
                        
                        <div class="relative z-10 mb-8">
                            <h3 class="text-xl font-black text-slate-900 mb-1">${agent.name}</h3>
                            <p class="text-[11px] font-bold text-indigo-600 uppercase tracking-widest mb-4">${agent.role}</p>
                            <p class="text-sm text-slate-500 leading-relaxed min-h-[3em]">${agent.desc}</p>
                        </div>

                        <div class="grid grid-cols-3 gap-4 mb-8 relative z-10 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                            <div class="text-center">
                                <div class="text-[10px] font-bold text-slate-400 uppercase mb-1">Carga</div>
                                <div class="text-sm font-black text-slate-900">${agent.load}%</div>
                            </div>
                            <div class="text-center border-l border-slate-200">
                                <div class="text-[10px] font-bold text-slate-400 uppercase mb-1">Tarefas</div>
                                <div class="text-sm font-black text-slate-900">${tasks}</div>
                            </div>
                            <div class="text-center border-l border-slate-200">
                                <div class="text-[10px] font-bold text-slate-400 uppercase mb-1">Uptime</div>
                                <div class="text-sm font-black text-slate-900">${uptime}%</div>
                            </div>
                        </div>

                        <div class="mt-auto relative z-10 flex gap-3">
                            <button onclick="selectAgent('${id}')" class="flex-grow py-3.5 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-indigo-600 shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                                Chat
                            </button>
                            <button class="w-12 flex items-center justify-center border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            </button>
                        </div>
                    </div>
                `;}).join('')}
                
                <!-- Card Adicionar (Visual) -->
                <div onclick="navigate('marketplace')" class="border-2 border-dashed border-slate-200 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-pointer group min-h-[400px] animate-entry" style="animation-delay: ${Object.keys(AGENTS).length * 100}ms">
                    <div class="w-20 h-20 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all">
                        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    </div>
                    <h3 class="text-xl font-black text-slate-900 mb-2">Explorar Loja</h3>
                    <p class="text-sm text-slate-400 max-w-[200px] leading-relaxed">Descubra novos agentes especializados para expandir sua equipa.</p>
                </div>
            </div>
        </div>
    `;
}

function renderMarketplace() {
    return `
        <div class="p-10 max-w-[1600px] mx-auto w-full animate-slide-up">
            <div class="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                <div>
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight mb-2">Loja de Modelos</h2>
                    <p class="text-slate-400 font-medium">Expanda as capacidades da sua organização com novos agentes.</p>
                </div>
                
                <div class="flex bg-slate-100 p-1.5 rounded-2xl">
                    <button onclick="navigate('agents')" class="px-6 py-2.5 text-slate-500 hover:text-slate-700 rounded-xl font-bold text-xs transition-all">Meus Agentes</button>
                    <button onclick="navigate('marketplace')" class="px-6 py-2.5 bg-white text-slate-900 rounded-xl shadow-sm font-bold text-xs transition-all">Loja de Modelos</button>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${Object.entries(MARKETPLACE_AGENTS).map(([id, agent], index) => {
                    const isInstalled = AGENTS[id] !== undefined;
                    return `
                    <div class="premium-card p-8 rounded-[2.5rem] group flex flex-col relative overflow-hidden hover:border-indigo-200 transition-all bg-white animate-entry" style="animation-delay: ${index * 100}ms">
                        <div class="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity transform scale-150 origin-top-right">
                            <svg class="w-40 h-40" fill="currentColor" viewBox="0 0 24 24"><path d="${agent.icon}"></path></svg>
                        </div>
                        
                        <div class="flex justify-between items-start mb-8 relative z-10">
                            <div class="w-16 h-16 bg-gradient-to-br ${agent.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300 group-hover:scale-110">
                                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${agent.icon}"></path></svg>
                            </div>
                            <span class="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wide bg-slate-50 text-slate-500 border border-slate-100">
                                ${agent.price}
                            </span>
                        </div>
                        
                        <div class="relative z-10 mb-8">
                            <h3 class="text-xl font-black text-slate-900 mb-1">${agent.name}</h3>
                            <p class="text-[11px] font-bold text-indigo-600 uppercase tracking-widest mb-4">${agent.role}</p>
                            <p class="text-sm text-slate-500 leading-relaxed min-h-[3em]">${agent.desc}</p>
                        </div>

                        <div class="mt-auto relative z-10">
                            ${isInstalled ? `
                                <button disabled class="w-full py-3.5 bg-emerald-50 text-emerald-600 font-bold text-xs rounded-xl border border-emerald-100 flex items-center justify-center gap-2 cursor-default">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                    Instalado
                                </button>
                            ` : `
                                <button onclick="hireAgent('${id}')" class="w-full py-3.5 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-indigo-600 shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                    Contratar Agente
                                </button>
                            `}
                        </div>
                    </div>
                `;}).join('')}
            </div>
        </div>
    `;
}

function renderReports() {
    return `
        <div class="p-10 max-w-[1500px] mx-auto w-full animate-slide-up">
            <div class="flex justify-between items-end mb-10">
                <div>
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight mb-2">Relatórios e Análises</h2>
                    <p class="text-slate-400 font-medium">Métricas detalhadas sobre a performance dos seus agentes.</p>
                </div>
                <div class="flex gap-3">
                    <button class="bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-50 transition-all flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        Últimos 30 dias
                    </button>
                    <button class="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        Exportar PDF
                    </button>
                </div>
            </div>

            <!-- Charts Section -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <!-- Chart 1: Token Usage -->
                <div class="premium-card p-8 rounded-[2.5rem]">
                    <h3 class="text-lg font-black text-slate-900 mb-6">Consumo de Tokens (Mensal)</h3>
                    <div class="h-64 flex items-end justify-between gap-2">
                        ${[45, 60, 75, 50, 80, 95, 70, 85, 60, 90, 100, 80].map((h, i) => `
                            <div class="w-full bg-indigo-50 rounded-t-lg relative group">
                                <div class="absolute bottom-0 w-full bg-indigo-500 rounded-t-lg transition-all duration-500 hover:bg-indigo-600" style="height: ${h}%"></div>
                                <div class="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded transition-opacity">
                                    ${h * 1000}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase">
                        <span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span><span>Jun</span>
                        <span>Jul</span><span>Ago</span><span>Set</span><span>Out</span><span>Nov</span><span>Dez</span>
                    </div>
                </div>

                <!-- Chart 2: Agent Performance -->
                <div class="premium-card p-8 rounded-[2.5rem]">
                    <h3 class="text-lg font-black text-slate-900 mb-6">Eficiência por Agente</h3>
                    <div class="space-y-6">
                        ${Object.values(AGENTS).map(agent => `
                            <div>
                                <div class="flex justify-between mb-2">
                                    <span class="text-xs font-bold text-slate-700">${agent.name}</span>
                                    <span class="text-xs font-black text-slate-900">${agent.load}%</span>
                                </div>
                                <div class="h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <div class="h-full bg-gradient-to-r ${agent.color}" style="width: ${agent.load}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Reports Table -->
            <div class="premium-card rounded-[2.5rem] overflow-hidden">
                <div class="p-8 border-b border-slate-100 flex justify-between items-center">
                    <h3 class="text-lg font-black text-slate-900">Arquivos Gerados</h3>
                    <div class="flex gap-2">
                        <input type="text" placeholder="Buscar relatório..." class="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs font-bold text-slate-600 outline-none focus:border-indigo-300 transition-all">
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <th class="p-6">Nome do Arquivo</th>
                                <th class="p-6">Data</th>
                                <th class="p-6">Tipo</th>
                                <th class="p-6">Tamanho</th>
                                <th class="p-6 text-right">Ação</th>
                            </tr>
                        </thead>
                        <tbody class="text-xs font-bold text-slate-600 divide-y divide-slate-50">
                            ${[
                                { name: 'Relatorio_Q1_2025.pdf', date: '12 Mar 2025', type: 'Performance', size: '2.4 MB' },
                                { name: 'Analise_Vendas_Fev.xlsx', date: '01 Mar 2025', type: 'Financeiro', size: '856 KB' },
                                { name: 'Auditoria_IA_Seguranca.pdf', date: '28 Fev 2025', type: 'Segurança', size: '1.2 MB' },
                                { name: 'Metricas_Operacionais.csv', date: '25 Fev 2025', type: 'Operações', size: '420 KB' },
                            ].map((file, index) => `
                                <tr class="hover:bg-slate-50/80 transition-colors group animate-entry" style="animation-delay: ${index * 50}ms">
                                    <td class="p-6 flex items-center gap-3 text-slate-900">
                                        <div class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                        </div>
                                        ${file.name}
                                    </td>
                                    <td class="p-6 text-slate-500">${file.date}</td>
                                    <td class="p-6"><span class="bg-slate-100 text-slate-500 px-2 py-1 rounded text-[10px] uppercase tracking-wide">${file.type}</span></td>
                                    <td class="p-6 text-slate-500">${file.size}</td>
                                    <td class="p-6 text-right">
                                        <button class="text-indigo-600 hover:text-indigo-800 font-bold hover:underline">Baixar</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderWorkflows() {
    return `
        <div class="p-10 max-w-[1500px] mx-auto w-full animate-slide-up">
            ${renderWorkflowModal()}
            <div class="flex justify-between items-end mb-10">
                <div>
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight mb-2">Fluxos de Automação</h2>
                    <p class="text-slate-400 font-medium">Orquestre seus agentes para executar tarefas complexas automaticamente.</p>
                </div>
                <button onclick="toggleWorkflowModal()" class="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                    Novo Fluxo
                </button>
            </div>

            <!-- Active Workflows Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
                ${state.workflows.map((wf, index) => `
                    <div class="premium-card p-6 rounded-[2rem] group hover:border-indigo-200 transition-all relative animate-entry" style="animation-delay: ${index * 100}ms">
                        <button onclick="deleteWorkflow('${wf.id}')" class="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                        <div class="flex justify-between items-start mb-4 pr-8">
                            <div class="p-3 rounded-xl ${wf.color}">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${wf.icon}"></path></svg>
                            </div>
                            <button onclick="toggleWorkflowStatus('${wf.id}')" class="${wf.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-100 text-slate-500 border-slate-200'} border px-2 py-1 rounded-lg text-[10px] font-black uppercase flex items-center gap-1.5 transition-all">
                                ${wf.status === 'active' ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Ativo' : 'Inativo'}
                            </button>
                        </div>
                        <h3 class="text-lg font-black text-slate-900 mb-1">${wf.name}</h3>
                        <p class="text-xs text-slate-500 font-medium mb-6 line-clamp-2 min-h-[2.5em]">${wf.desc}</p>
                        
                        <div class="flex items-center gap-2 mb-6">
                            ${wf.steps.map((step, i) => `
                                <div class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold">${step}</div>
                                ${i < wf.steps.length - 1 ? '<div class="h-px w-4 bg-slate-200"></div>' : ''}
                            `).join('')}
                        </div>

                        <div class="flex justify-between items-center pt-4 border-t border-slate-50">
                            <span class="text-[10px] font-bold text-slate-400">Execuções: <span class="text-slate-900">${wf.stats.runs}</span></span>
                            <span class="text-[10px] font-bold text-slate-400">Última: ${wf.stats.last}</span>
                        </div>
                    </div>
                `).join('')}

                <!-- Workflow Card 3 (New/Empty state) -->
                <div onclick="toggleWorkflowModal()" class="premium-card p-6 rounded-[2rem] group cursor-pointer hover:border-indigo-200 transition-all border-dashed border-2 border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center text-center min-h-[280px] animate-entry" style="animation-delay: ${state.workflows.length * 100}ms">
                    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-300 mb-3 shadow-sm group-hover:text-indigo-600 group-hover:scale-110 transition-all">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    </div>
                    <h3 class="text-sm font-black text-slate-900">Criar a partir de Modelo</h3>
                    <p class="text-[10px] text-slate-400 mt-1">Use templates pré-configurados</p>
                </div>
            </div>

            <!-- Recent Executions Table -->
            <div class="premium-card rounded-[2.5rem] overflow-hidden">
                <div class="p-8 border-b border-slate-100 flex justify-between items-center">
                    <h3 class="text-lg font-black text-slate-900">Histórico de Execuções</h3>
                    <button class="text-xs font-bold text-indigo-600 hover:underline">Ver Logs Completos</button>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <th class="p-6">Fluxo</th>
                                <th class="p-6">Status</th>
                                <th class="p-6">Duração</th>
                                <th class="p-6">Iniciado</th>
                                <th class="p-6 text-right">Detalhes</th>
                            </tr>
                        </thead>
                        <tbody class="text-xs font-bold text-slate-600 divide-y divide-slate-50">
                            <tr class="hover:bg-slate-50/80 transition-colors">
                                <td class="p-6 text-slate-900">Triagem de Leads</td>
                                <td class="p-6"><span class="bg-emerald-50 text-emerald-600 px-2 py-1 rounded text-[10px] uppercase tracking-wide">Sucesso</span></td>
                                <td class="p-6">1.2s</td>
                                <td class="p-6">Há 2 min</td>
                                <td class="p-6 text-right"><button class="text-slate-400 hover:text-indigo-600"><svg class="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button></td>
                            </tr>
                            <tr class="hover:bg-slate-50/80 transition-colors">
                                <td class="p-6 text-slate-900">Relatório Executivo</td>
                                <td class="p-6"><span class="bg-slate-100 text-slate-500 px-2 py-1 rounded text-[10px] uppercase tracking-wide">Agendado</span></td>
                                <td class="p-6">-</td>
                                <td class="p-6">Próx: 08:00</td>
                                <td class="p-6 text-right"><button class="text-slate-400 hover:text-indigo-600"><svg class="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderKpiCard(title, value, change, isPositive, icon, chartPath, delay) {
    const colorClass = isPositive === true ? 'text-emerald-500' : isPositive === false ? 'text-rose-500' : 'text-slate-400';
    const bgClass = isPositive === true ? 'bg-emerald-50' : isPositive === false ? 'bg-rose-50' : 'bg-slate-50';
    
    return `
        <div class="premium-card p-6 rounded-[2rem] animate-entry" style="animation-delay: ${delay}ms">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">${title}</p>
                    <h3 class="text-2xl font-black text-slate-900">${value}</h3>
                </div>
                <div class="p-2.5 rounded-xl ${bgClass} ${colorClass}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"></path></svg>
                </div>
            </div>
            <div class="flex items-end justify-between">
                <span class="text-xs font-bold ${colorClass} flex items-center gap-1 bg-white px-2 py-1 rounded-lg shadow-sm border border-slate-100">
                    ${isPositive === true ? '<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>' : isPositive === false ? '<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>' : ''}
                    ${change}
                </span>
                <svg class="w-16 h-8 text-indigo-500 opacity-20" viewBox="0 0 40 20" preserveAspectRatio="none">
                    <path d="${chartPath}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"></path>
                </svg>
            </div>
        </div>
    `;
}

function navigate(page) {
    state.page = page;
    render();
}

function login() {
    const email = document.getElementById('login-email')?.value || 'usuario@demo.com';
    const name = document.getElementById('auth-name')?.value || 'Carlos Silva';
    
    state.user = {
        name: name,
        email: email,
        avatar: null,
        company: {
            name: document.getElementById('auth-company')?.value || 'Minha Empresa',
            plan: 'PRO'
        }
    };
    
    localStorage.setItem('ethra_current_user', JSON.stringify(state.user));
    state.page = 'dashboard';
    render();
}

function logout() {
    state.user = null;
    localStorage.removeItem('ethra_current_user');
    state.page = 'landing';
    render();
}

function selectAgent(id) {
    state.activeAgent = id;
    state.page = 'agent';
    render();
}

function hireAgent(id) {
    if (!AGENTS[id]) {
        AGENTS[id] = { ...MARKETPLACE_AGENTS[id], status: 'Idle', load: 0 };
        localStorage.setItem('ethra_agents', JSON.stringify(AGENTS));
        state.notifications.unshift({
            id: Date.now(),
            title: 'Novo Agente Contratado',
            message: `${MARKETPLACE_AGENTS[id].name} foi adicionado à sua equipa.`,
            time: 'Agora',
            type: 'success',
            read: false
        });
        render();
    }
}

function toggleFaq(index) {
    const content = document.getElementById(`faq-content-${index}`);
    const icon = document.getElementById(`faq-icon-${index}`);
    
    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        icon.style.transform = 'rotate(0deg)';
        icon.classList.remove('bg-indigo-50', 'text-indigo-600');
    } else {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.style.transform = 'rotate(180deg)';
        icon.classList.add('bg-indigo-50', 'text-indigo-600');
    }
}

function renderWorkflowModal() {
    if (!state.showWorkflowModal) return '';
    return `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-8 animate-slide-up">
                <h3 class="text-xl font-black text-slate-900 mb-4">Novo Fluxo de Trabalho</h3>
                <p class="text-slate-500 mb-6">Funcionalidade de criação de workflows em desenvolvimento.</p>
                <div class="flex justify-end gap-3">
                    <button onclick="toggleWorkflowModal()" class="px-4 py-2 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-all">Cancelar</button>
                    <button onclick="toggleWorkflowModal()" class="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all">Salvar</button>
                </div>
            </div>
        </div>
    `;
}

function toggleWorkflowModal() {
    state.showWorkflowModal = !state.showWorkflowModal;
    render();
}

function deleteWorkflow(id) {
    if(confirm('Tem certeza que deseja excluir este fluxo?')) {
        state.workflows = state.workflows.filter(w => w.id !== id);
        localStorage.setItem('ethra_workflows', JSON.stringify(state.workflows));
        render();
    }
}

function toggleWorkflowStatus(id) {
    const wf = state.workflows.find(w => w.id === id);
    if (wf) {
        wf.status = wf.status === 'active' ? 'inactive' : 'active';
        localStorage.setItem('ethra_workflows', JSON.stringify(state.workflows));
        render();
    }
}

function renderAgentChat() { return renderPlaceholder(); }
function renderTeam() { return renderPlaceholder(); }
function renderIntegrations() { return renderPlaceholder(); }
function renderKnowledgeBase() { return renderPlaceholder(); }
function renderSettings() { return renderPlaceholder(); }
function renderNotifications() { return renderPlaceholder(); }
function renderProfile() { return renderPlaceholder(); }

// Inicialização
render();