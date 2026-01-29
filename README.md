# DMV Digital Spark - Client Portal

Portal de acompanhamento de projetos para clientes médicos.

## Quick Start

### 1. Deploy no GitHub Pages

```bash
# 1. Crie um repositório no GitHub (ex: client-portal-adriana)

# 2. Navegue até a pasta do projeto
cd dmv-client-panel

# 3. Inicialize o Git e faça push
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/client-portal-adriana.git
git push -u origin main

# 4. Ative o GitHub Pages:
#    - Vá em Settings > Pages
#    - Source: Deploy from a branch
#    - Branch: main / root
#    - Save
```

O portal estará disponível em: `https://SEU-USUARIO.github.io/client-portal-adriana/`

---

## Customização para Cada Cliente

### Editando o data.js

O arquivo `data.js` contém todas as informações do cliente. Edite conforme necessário:

```javascript
const clientData = {
    client: {
        name: "Dra. Adriana",              // Nome exibido
        projectName: "E-book Skincare...",  // Nome do projeto
        startDate: "15 Jan 2026",           // Data de início
        nextMeeting: "28 Jan, 15h",         // Próxima reunião
    },

    progress: {
        overall: 65,  // Progresso geral (0-100)
    },

    // ... mais configurações
};
```

### Atualizando Status das Tarefas

No `data.js`, atualize o status de cada tarefa:
- `"complete"` - Concluído
- `"in-progress"` - Em andamento
- `"pending"` - Pendente

### Ativando Resultados (Mês 3+)

Após o lançamento, ative a seção de resultados:

```javascript
showResults: true,

results: {
    totalRevenue: "R$ 15.760",
    totalSales: 180,
    roas: "3.2x",
    adSpend: "R$ 4.925",
},
```

---

## Gerenciando Múltiplos Clientes

### Opção 1: Repositórios Separados (Recomendado)
Crie um repositório diferente para cada cliente:
- `client-portal-adriana`
- `client-portal-joao`
- `client-portal-maria`

Cada um terá sua própria URL.

### Opção 2: Subpastas
```
dmv-portals/
├── adriana/
│   ├── index.html
│   ├── styles.css
│   ├── data.js
│   └── app.js
├── joao/
│   └── ...
└── maria/
    └── ...
```

URLs: `seu-site.com/adriana/`, `seu-site.com/joao/`

---

## Adicionando Links aos Deliverables

No `data.js`, atualize os links conforme for entregando materiais:

```javascript
links: {
    marketResearch: "https://docs.google.com/document/d/...",
    ebookFinal: "https://drive.google.com/file/d/.../view",
    salesPagePreview: "https://preview.seusite.com/adriana",
},
```

No `index.html`, encontre os elementos e atualize os `href`:

```html
<a href="#" class="task-link">Ver documento</a>
<!-- Mude para: -->
<a href="https://docs.google.com/..." class="task-link" target="_blank">Ver documento</a>
```

---

## Estrutura dos Arquivos

```
dmv-client-panel/
├── index.html     # Estrutura da página
├── styles.css     # Estilos visuais
├── data.js        # Dados do cliente (EDITE ESTE)
├── app.js         # Lógica da aplicação
└── README.md      # Este arquivo
```

---

## Checklist de Atualização Semanal

- [ ] Atualizar `progress.overall` no data.js
- [ ] Marcar tarefas concluídas como `"complete"`
- [ ] Atualizar `currentPhase.nextDeliverable`
- [ ] Adicionar links para novos materiais entregues
- [ ] Atualizar `client.nextMeeting`
- [ ] Commit e push para GitHub

```bash
git add .
git commit -m "Atualização semanal - [data]"
git push
```

---

## Personalizações Avançadas

### Mudar Cores (styles.css)

```css
:root {
    --primary-yellow: #FFD700;    /* Amarelo principal */
    --primary-blue: #1a237e;      /* Azul principal */
}
```

### Adicionar Logo

Substitua o texto do logo por uma imagem:

```html
<div class="logo">
    <img src="logo.png" alt="DMV Digital Spark" height="40">
</div>
```

### Adicionar WhatsApp Button

```html
<a href="https://wa.me/5511999999999" class="whatsapp-btn">
    💬 Falar com a equipe
</a>
```

---

## Suporte

Dúvidas? Entre em contato:
- Email: contato@dmvdigitalspark.com
- Site: https://dmvdigitalspark.com
