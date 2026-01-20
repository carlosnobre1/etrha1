// Inicializar ícones
if (typeof lucide !== 'undefined') lucide.createIcons();

// Dados do Meta Ads (Mock)
const campaignData = [
    { id: 1, name: 'B2B_LeadGen_Lookalike_Q1', status: 'ACTIVE', spend: 12500, conversions: 320, ctr: 1.8, cpc: 4.50, cpm: 25.00, freq: 2.1, score: 85 },
    { id: 2, name: 'B2C_Sales_Retargeting_LAL', status: 'ACTIVE', spend: 8400, conversions: 180, ctr: 2.4, cpc: 2.10, cpm: 18.50, freq: 4.8, score: 92 },
    { id: 3, name: 'Brand_Awareness_Video_Brasil', status: 'ACTIVE', spend: 3200, conversions: 15, ctr: 0.9, cpc: 1.20, cpm: 8.00, freq: 1.4, score: 45 },
    { id: 4, name: 'B2B_Enterprise_DecisionMakers', status: 'PAUSED', spend: 5000, conversions: 22, ctr: 1.2, cpc: 12.50, cpm: 45.00, freq: 3.2, score: 30 }
];

// Gestão de Abas
function showTab(tabId, btn) {
    const tabContent = document.getElementById(tabId);
    if (!tabContent) return;

    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    tabContent.classList.add('active');
    
    document.querySelectorAll('.sidebar-btn').forEach(b => {
        b.classList.remove('sidebar-active', 'text-white', 'bg-blue-600');
        b.classList.add('text-slate-400', 'hover:bg-slate-900');
    });
    btn.classList.add('sidebar-active');
    btn.classList.remove('text-slate-400', 'hover:bg-slate-900');

    // Init Simulator Chart if needed
    if (tabId === 'simulator' && !simChartInstance) setTimeout(initSimulator, 100);
    if (tabId === 'report') generateReport();
}

// Gráfico de Tendência (Chart.js)
const efficiencyChartEl = document.getElementById('efficiencyChart');
if (efficiencyChartEl) {
const ctx = efficiencyChartEl.getContext('2d');

// Gradiente para o gráfico de barras
const gradientSpend = ctx.createLinearGradient(0, 0, 0, 400);
gradientSpend.addColorStop(0, 'rgba(99, 102, 241, 0.8)');
gradientSpend.addColorStop(1, 'rgba(99, 102, 241, 0.2)');

const efficiencyChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['01/01', '03/01', '05/01', '07/01', '09/01', '11/01', '13/01', '15/01'],
        datasets: [
            {
                type: 'line',
                label: 'ROAS',
                data: [2.1, 2.4, 2.2, 2.8, 3.1, 2.9, 3.5, 3.8],
                borderColor: '#34d399',
                borderWidth: 3,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#34d399',
                pointRadius: 4,
                tension: 0.4,
                yAxisID: 'y1'
            },
            {
                type: 'bar',
                label: 'Investimento (R$)',
                data: [1200, 1400, 1100, 1500, 1800, 1600, 2000, 2200],
                backgroundColor: gradientSpend,
                borderRadius: 4,
                barPercentage: 0.6,
                yAxisID: 'y'
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { font: { size: 10 } } },
            y: { position: 'left', grid: { color: '#f1f5f9', borderDash: [5, 5] }, ticks: { callback: (val) => 'R$ ' + val } },
            y1: { position: 'right', grid: { display: false }, ticks: { callback: (val) => val + 'x' } }
        }
    }
});
}
// Gráfico de Plataformas (Doughnut)
const platformChartEl = document.getElementById('platformChart');
if (platformChartEl) {
const ctxPlatform = platformChartEl.getContext('2d');
new Chart(ctxPlatform, {
    type: 'doughnut',
    data: {
        labels: ['Meta', 'Google', 'LinkedIn'],
        datasets: [{
            data: [55, 30, 15],
            backgroundColor: ['#2563eb', '#f43f5e', '#0284c7'],
            borderWidth: 0,
            hoverOffset: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: { legend: { display: false } }
    }
});
}
// Gráfico de Radar de Risco
const riskRadarChartEl = document.getElementById('riskRadarChart');
if (riskRadarChartEl) {
const ctxRisk = riskRadarChartEl.getContext('2d');
new Chart(ctxRisk, {
    type: 'radar',
    data: {
        labels: ['Fadiga Criativa', 'Saturação', 'CPA', 'Policy', 'Técnico'],
        datasets: [{
            label: 'Nível de Risco',
            data: [85, 90, 65, 20, 45],
            fill: true,
            backgroundColor: 'rgba(244, 63, 94, 0.2)',
            borderColor: '#f43f5e',
            pointBackgroundColor: '#f43f5e',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#f43f5e'
        }]
    },
    options: {
        elements: { line: { borderWidth: 3 } },
        scales: {
            r: {
                angleLines: { color: '#e2e8f0' },
                grid: { color: '#e2e8f0' },
                pointLabels: { font: { size: 10, weight: 'bold' }, color: '#64748b' },
                suggestedMin: 0,
                suggestedMax: 100
            }
        },
        plugins: { legend: { display: false } }
    }
});
}
// Tabela de Campanhas
const tableBody = document.getElementById('campaignTable');
if (tableBody) {
campaignData.forEach(camp => {
    const scoreColor = camp.score > 70 ? 'bg-emerald-500' : camp.score > 40 ? 'bg-amber-500' : 'bg-rose-500';
    const verdictIcon = camp.score > 80 ? 'arrow-up-right' : 'info';
    const verdictText = camp.score > 80 ? 'Escalar' : camp.score > 40 ? 'Otimizar' : 'Revisar';
    
    tableBody.innerHTML += `
        <tr class="hover:bg-slate-50 transition">
            <td class="px-8 py-6 font-bold text-sm text-slate-800">${camp.name}</td>
            <td class="px-8 py-6 text-slate-600 font-medium">R$ ${camp.spend.toLocaleString()}</td>
            <td class="px-8 py-6 text-slate-500 text-xs font-bold">${camp.ctr}%</td>
            <td class="px-8 py-6 text-slate-500 text-xs font-bold">R$ ${camp.cpc.toFixed(2)}</td>
            <td class="px-8 py-6 text-slate-500 text-xs font-bold">R$ ${camp.cpm.toFixed(2)}</td>
            <td class="px-8 py-6">
                <div class="flex items-center gap-3">
                    <div class="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full ${scoreColor}" style="width: ${camp.score}%"></div>
                    </div>
                    <span class="text-[10px] font-black text-slate-400">${camp.score}</span>
                </div>
            </td>
            <td class="px-8 py-6 uppercase font-black text-[10px] ${camp.freq > 4 ? 'text-rose-500' : 'text-slate-500'}">${camp.freq}x</td>
            <td class="px-8 py-6">
                <div class="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-tighter">
                    <i data-lucide="${verdictIcon}" class="w-4 h-4 ${camp.score > 80 ? 'text-emerald-500' : 'text-amber-500'}"></i>
                    ${verdictText}
                </div>
            </td>
        </tr>
    `;
});
if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Cálculo de métricas reais baseadas nos dados das campanhas
const realMetrics = campaignData.reduce((acc, campaign) => {
    return {
        spend: acc.spend + campaign.spend,
        conversions: acc.conversions + campaign.conversions
    };
}, { spend: 0, conversions: 0 });

// Lógica do Simulador Avançado
const simState = {
    baseSpend: realMetrics.spend,
    baseConversions: realMetrics.conversions,
    ticket: 150, // Default ticket
    scenario: 'realistic',
    multiplier: 1.0
};

const scenarios = {
    pessimistic: { decay: 0.35, label: 'Conservador', color: '#f43f5e' },
    realistic: { decay: 0.15, label: 'Realista', color: '#6366f1' },
    optimistic: { decay: 0.05, label: 'Otimista', color: '#10b981' }
};

let simChartInstance = null;

function initSimulator() {
    const simChartEl = document.getElementById('simulatorChart');
    if (!simChartEl) return;
    const ctxSim = simChartEl.getContext('2d');
    simChartInstance = new Chart(ctxSim, {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                {
                    label: 'Receita Projetada',
                    data: [],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.05)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6
                },
                {
                    label: 'Ponto Atual',
                    data: [],
                    backgroundColor: '#ffffff',
                    borderColor: '#1e293b',
                    borderWidth: 3,
                    pointRadius: 8,
                    pointHoverRadius: 10,
                    showLine: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { intersect: false, mode: 'index' },
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, title: { display: true, text: 'Multiplicador de Budget', font: { size: 10, weight: 'bold' } } },
                y: { grid: { color: '#f1f5f9', borderDash: [5, 5] }, ticks: { callback: (val) => 'R$ ' + val/1000 + 'k' } }
            }
        }
    });
    updateSimulation();
}

function setScenario(type) {
    simState.scenario = type;
    document.querySelectorAll('.scenario-btn').forEach(btn => {
        const isSelected = btn.dataset.scenario === type;
        const colorClass = type === 'realistic' ? 'indigo' : type === 'pessimistic' ? 'rose' : 'emerald';
        
        if (isSelected) {
            btn.className = `scenario-btn p-2 rounded-lg border-${colorClass}-500 bg-${colorClass}-600 text-white text-[10px] font-bold uppercase shadow-lg shadow-${colorClass}-500/20 transition-all`;
        } else {
            btn.className = 'scenario-btn p-2 rounded-lg border border-slate-800 bg-slate-900 text-[10px] font-bold uppercase hover:bg-slate-800 transition text-slate-400';
        }
    });
    updateSimulation();
}

function updateSimulation() {
    const budgetRange = document.getElementById('budgetRange');
    const ticketInput = document.getElementById('ticketInput');
    if (!budgetRange || !ticketInput) return;
    const mult = parseFloat(budgetRange.value);
    const ticket = parseFloat(ticketInput.value) || 0;
    simState.multiplier = mult;
    simState.ticket = ticket;

    document.getElementById('multiplierValue').innerText = mult + 'x';

    const labels = [];
    const revenueData = [];
    const currentPointData = [];

    for (let i = 0.5; i <= 3.0; i += 0.1) {
        const m = parseFloat(i.toFixed(1));
        labels.push(m + 'x');
        
        const spend = simState.baseSpend * m;
        const decay = scenarios[simState.scenario].decay;
        // Efficiency formula: drops as spend increases
        const efficiency = m > 1 ? 1 - ((m - 1) * decay) : 1 + ((1 - m) * (decay * 0.5));
        
        const convs = simState.baseConversions * m * Math.max(0.1, efficiency);
        const rev = convs * simState.ticket;
        
        revenueData.push(rev);

        if (m === mult) {
            currentPointData.push(rev);
            
            document.getElementById('simSpend').innerText = 'R$ ' + Math.round(spend).toLocaleString();
            document.getElementById('simRevenue').innerText = 'R$ ' + Math.round(rev).toLocaleString();
            
            const roas = spend > 0 ? (rev / spend).toFixed(2) : '0.00';
            const roasEl = document.getElementById('simRoas');
            roasEl.innerText = roas + 'x';
            roasEl.className = `text-xl font-black ${parseFloat(roas) > 2 ? 'text-emerald-500' : parseFloat(roas) > 1 ? 'text-indigo-500' : 'text-rose-500'}`;
            
            const profit = rev - spend;
            document.getElementById('simProfit').innerText = 'R$ ' + Math.round(profit).toLocaleString();
        } else {
            currentPointData.push(null);
        }
    }

    if (simChartInstance) {
        simChartInstance.data.labels = labels;
        simChartInstance.data.datasets[0].data = revenueData;
        simChartInstance.data.datasets[0].borderColor = scenarios[simState.scenario].color;
        simChartInstance.data.datasets[0].backgroundColor = scenarios[simState.scenario].color + '1A';
        simChartInstance.data.datasets[1].data = currentPointData;
        simChartInstance.update();
    }
}

function resetSimulator() {
    const budgetRange = document.getElementById('budgetRange');
    const ticketInput = document.getElementById('ticketInput');
    if (budgetRange) budgetRange.value = 1.0;
    if (ticketInput) ticketInput.value = 150;
    setScenario('realistic');
}

const budgetRangeEl = document.getElementById('budgetRange');
if (budgetRangeEl) budgetRangeEl.addEventListener('input', updateSimulation);
const ticketInputEl = document.getElementById('ticketInput');
if (ticketInputEl) ticketInputEl.addEventListener('input', updateSimulation);

// Gerador de Relatório Dinâmico
function generateReport() {
    if (!document.getElementById('reportDate')) return;
    // 1. Calculate Aggregates
    const totalSpend = campaignData.reduce((sum, c) => sum + c.spend, 0);
    const totalConvs = campaignData.reduce((sum, c) => sum + c.conversions, 0);
    const weightedCPA = totalSpend / totalConvs;
    const estimatedRevenue = totalConvs * 150; // Using fixed ticket 150
    const globalROAS = estimatedRevenue / totalSpend;

    // 2. Update Header Metrics
    document.getElementById('reportDate').innerText = 'DATA: ' + new Date().toLocaleDateString('pt-BR');
    document.getElementById('reportSpend').innerText = 'R$ ' + totalSpend.toLocaleString();
    document.getElementById('reportConvs').innerText = totalConvs;
    document.getElementById('reportCpa').innerText = 'R$ ' + weightedCPA.toFixed(2);
    document.getElementById('reportRoas').innerText = globalROAS.toFixed(2) + 'x';

    // 3. Generate Summary
    const bestCampaign = campaignData.reduce((prev, current) => (prev.score > current.score) ? prev : current);
    const summaryText = `O período analisado demonstra uma eficiência operacional sólida, com um ROAS global de ${globalROAS.toFixed(2)}x. A campanha destaque "${bestCampaign.name}" lidera a performance com score ${bestCampaign.score}/100. Recomendamos realocação de budget para maximizar a escala nos vetores de maior tração.`;
    document.getElementById('reportSummary').innerText = `"${summaryText}"`;

    // 4. Strengths & Weaknesses
    const strengthsList = document.getElementById('reportStrengths');
    const weaknessesList = document.getElementById('reportWeaknesses');
    strengthsList.innerHTML = '';
    weaknessesList.innerHTML = '';

    campaignData.forEach(c => {
        // Strength logic
        if (c.score >= 80) {
            strengthsList.innerHTML += `<li class="flex gap-2"><i data-lucide="check-circle" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i> <span><strong>${c.name}:</strong> Alta eficiência (Score ${c.score}) e volume consistente.</span></li>`;
        } else if (c.cpc < 2.0) {
            strengthsList.innerHTML += `<li class="flex gap-2"><i data-lucide="check-circle" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i> <span><strong>${c.name}:</strong> CPC otimizado (R$ ${c.cpc.toFixed(2)}).</span></li>`;
        }

        // Weakness logic
        if (c.freq > 4) {
            weaknessesList.innerHTML += `<li class="flex gap-2"><i data-lucide="alert-circle" class="w-4 h-4 text-rose-500 shrink-0 mt-0.5"></i> <span><strong>${c.name}:</strong> Saturação de audiência (Freq ${c.freq}x).</span></li>`;
        }
        if (c.score < 50) {
            weaknessesList.innerHTML += `<li class="flex gap-2"><i data-lucide="alert-circle" class="w-4 h-4 text-rose-500 shrink-0 mt-0.5"></i> <span><strong>${c.name}:</strong> Baixa performance técnica (Score ${c.score}).</span></li>`;
        }
    });

    // 5. Actions
    const actionsList = document.getElementById('reportActions');
    actionsList.innerHTML = '';
    
    // Logic for actions
    const scaleCampaigns = campaignData.filter(c => c.score > 80);
    const fixCampaigns = campaignData.filter(c => c.score < 50);

    if (scaleCampaigns.length > 0) {
        actionsList.innerHTML += `
            <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div class="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">1</div>
                <div>
                    <h5 class="font-bold text-slate-900 text-sm">Escalar Vencedores</h5>
                    <p class="text-xs text-slate-500">Aumentar budget em 20% para: ${scaleCampaigns.map(c => c.name).join(', ')}.</p>
                </div>
            </div>`;
    }
    
    if (fixCampaigns.length > 0) {
        actionsList.innerHTML += `
            <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div class="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center font-bold">2</div>
                <div>
                    <h5 class="font-bold text-slate-900 text-sm">Estancar Perdas</h5>
                    <p class="text-xs text-slate-500">Pausar ou revisar criativos de: ${fixCampaigns.map(c => c.name).join(', ')}.</p>
                </div>
            </div>`;
    }

    // Generic action
    actionsList.innerHTML += `
        <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div class="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">${scaleCampaigns.length > 0 || fixCampaigns.length > 0 ? 3 : 1}</div>
            <div>
                <h5 class="font-bold text-slate-900 text-sm">Renovação de Criativos</h5>
                <p class="text-xs text-slate-500">A frequência média global está em ${(campaignData.reduce((a,b)=>a+b.freq,0)/campaignData.length).toFixed(1)}x. Planejar novos assets para a próxima sprint.</p>
            </div>
        </div>`;

    if (typeof lucide !== 'undefined') lucide.createIcons();
}