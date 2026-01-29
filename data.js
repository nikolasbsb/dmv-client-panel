/**
 * DMV Digital Spark - Client Data Configuration
 *
 * Edit this file to customize the portal for each client.
 * For multiple clients, create separate folders with different data.js files.
 */

const clientData = {
    // Client Information
    client: {
        name: "Dra. Adriana",
        fullName: "Dra. Adriana Gutler",
        projectName: "E-book Skincare para Médicos",
        startDate: "15 Jan 2026",
        nextMeeting: "28 Jan, 15h",
    },

    // Current Progress (0-100)
    progress: {
        overall: 65,
        month1: 100,
        month2: 35,
        month3: 0,
    },

    // Current Phase Info
    currentPhase: {
        month: 2,
        name: "Criação dos Ativos",
        nextDeliverable: "Página de Vendas",
    },

    // Show results section? (Enable after Month 3 launch)
    showResults: false,

    // Results Data (Month 3+)
    results: {
        totalRevenue: "R$ 0",
        totalSales: 0,
        roas: "0x",
        adSpend: "R$ 0",
    },

    // Deliverable Links (Update as you complete items)
    links: {
        // Month 1 Documents
        kickoffRecording: "#",
        marketResearch: "#",
        persona: "#",
        transformationJourney: "#",
        ebookFinal: "#",

        // Month 2 Assets
        vslScript: "#",
        recordingBriefing: "#",
        salesPagePreview: "#",
        adScripts: "#",

        // Month 3 Results
        // Add links to dashboards, reports, etc.
    },

    // Doctor's Action Items
    actions: [
        {
            title: "Gravar o VSL",
            description: "Vídeo de 4-6 minutos seguindo o roteiro aprovado",
            deadline: "30 Jan 2026",
            priority: "high", // high, medium, low
            links: [
                { label: "Ver Roteiro", url: "#", primary: true },
                { label: "Tutorial de Gravação", url: "#", primary: false },
            ]
        },
        {
            title: "Revisar Página de Vendas",
            description: "Verificar textos e aprovar o layout antes de publicar",
            deadline: "05 Fev 2026",
            priority: "medium",
            links: [
                { label: "Ver Preview", url: "#", primary: true },
            ]
        }
    ],

    // Task Status for Timeline
    // Status options: "complete", "in-progress", "pending"
    tasks: {
        month1: {
            kickoff: "complete",
            marketResearch: "complete",
            persona: "complete",
            journey: "complete",
            ebookContent: "complete",
            ebookDesign: "complete",
        },
        month2: {
            vslScript: "complete",
            recordingBriefing: "complete",
            vslRecording: "in-progress",    // Doctor's action
            vslEditing: "pending",
            salesPage: "in-progress",
            adScripts: "pending",
            adRecording: "pending",         // Doctor's action
            adEditing: "pending",
            paymentGateway: "pending",
            memberArea: "pending",
        },
        month3: {
            metaAdsSetup: "pending",
            trafficStart: "pending",
            audienceWarming: "pending",
            weeklyReports: "pending",
            campaignOptimization: "pending",
            nextProductPlanning: "pending",
        }
    }
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = clientData;
}
