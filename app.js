// Application data from JSON
const appData = {
  "products": [
    {
      "id": 1,
      "name": "IR-500 Rotary Screw Compressor",
      "category": "Air Compressors",
      "power": "37 kW",
      "capacity": "6.8 m³/min",
      "efficiency": "VSD",
      "noise": "65 dB(A)",
      "price": "$45,000",
      "features": ["Energy Efficient", "Remote Monitoring", "Low Maintenance"]
    },
    {
      "id": 2,
      "name": "IR-750 Rotary Screw Compressor",
      "category": "Air Compressors", 
      "power": "55 kW",
      "capacity": "9.2 m³/min",
      "efficiency": "VSD+",
      "noise": "62 dB(A)",
      "price": "$58,000",
      "features": ["High Efficiency", "Smart Controls", "Predictive Maintenance"]
    },
    {
      "id": 3,
      "name": "IR-1000 Industrial Pump",
      "category": "Industrial Pumps",
      "power": "75 kW",
      "capacity": "12.5 m³/min",
      "efficiency": "Standard",
      "noise": "68 dB(A)",
      "price": "$72,000",
      "features": ["Heavy Duty", "Corrosion Resistant", "High Pressure"]
    }
  ],
  "spareParts": [
    {
      "partNumber": "SP-001",
      "name": "Air Filter Element",
      "compatibility": ["IR-500", "IR-750"],
      "price": "$85",
      "stock": "In Stock"
    },
    {
      "partNumber": "SP-002", 
      "name": "Oil Separator",
      "compatibility": ["IR-500", "IR-750"],
      "price": "$240",
      "stock": "In Stock"
    },
    {
      "partNumber": "SP-003",
      "name": "Pressure Sensor",
      "compatibility": ["IR-1000"],
      "price": "$320",
      "stock": "Limited Stock"
    }
  ],
  "documents": [
    {
      "id": 1,
      "name": "IR-500 Installation Manual",
      "type": "Manual",
      "category": "Installation",
      "size": "2.4 MB",
      "format": "PDF"
    },
    {
      "id": 2,
      "name": "IR-750 Technical Specifications",
      "type": "Spec Sheet",
      "category": "Technical", 
      "size": "1.8 MB",
      "format": "PDF"
    },
    {
      "id": 3,
      "name": "Compressor CAD Files",
      "type": "CAD",
      "category": "Design",
      "size": "15.2 MB",
      "format": "DWG"
    },
    {
      "id": 4,
      "name": "Safety Guidelines",
      "type": "Manual",
      "category": "Safety",
      "size": "3.1 MB", 
      "format": "PDF"
    }
  ],
  "assetData": [
    {
      "assetId": "AC-001",
      "name": "IR-500 Unit #1",
      "status": "Running",
      "health": 92,
      "efficiency": 87,
      "runHours": 2450,
      "nextMaintenance": "2025-09-15",
      "alerts": []
    },
    {
      "assetId": "AC-002", 
      "name": "IR-750 Unit #2",
      "status": "Warning", 
      "health": 78,
      "efficiency": 82,
      "runHours": 3200,
      "nextMaintenance": "2025-08-20",
      "alerts": ["Oil filter replacement needed", "Pressure variance detected"]
    }
  ],
  "chatResponses": {
    "product_inquiry": "I can help you find the right product. What type of equipment are you looking for and what are your capacity requirements?",
    "technical_support": "For technical support, I can connect you with our engineering team or help you find relevant documentation. What specific issue are you experiencing?",
    "service_booking": "I can help you schedule service. Let me transfer you to our service booking system. What type of service do you need?",
    "spare_parts": "I can help you find spare parts. Do you have the part number or equipment model you need parts for?"
  },
  "serviceTypes": [
    "Preventive Maintenance",
    "Emergency Repair", 
    "Installation Support",
    "Performance Optimization",
    "Training Session"
  ],
  "personas": [
    {
      "name": "Procurement Manager",
      "priorities": ["Pricing", "ROI", "Vendor Relations", "Contract Terms"],
      "primaryFeatures": ["Product Comparison", "Energy Calculator", "Quote Builder"]
    },
    {
      "name": "Project Engineer", 
      "priorities": ["Technical Specs", "Documentation", "Compliance", "Integration"],
      "primaryFeatures": ["Product Configurator", "Technical Docs", "CAD Files"]
    },
    {
      "name": "Maintenance Engineer",
      "priorities": ["Reliability", "Service", "Spare Parts", "Asset Monitoring"], 
      "primaryFeatures": ["Spare Parts Catalog", "Service Booking", "IoT Dashboard"]
    }
  ]
};

// Global state
let currentPersona = 'procurement';
let currentSection = 'hero';
let selectedProducts = [];
let selectedDocuments = [];
let chatOpen = false;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeLocation();
    initializeNavigation();
    initializePersonaSelector();
    initializeProductConfigurator();
    initializeProductComparison();
    initializeSpareParts();
    initializeEnergyCalculator();
    initializeServiceBooking();
    initializeDocumentation();
    initializeDashboard();
    initializeChat();
    initializeSearch();
});

// Location detection simulation
function initializeLocation() {
    const locationSpan = document.getElementById('location');
    const currencySpan = document.getElementById('currency');
    
    setTimeout(() => {
        locationSpan.textContent = '🌍 United States';
        currencySpan.textContent = 'USD';
    }, 1000);
}

// Navigation system
function initializeNavigation() {
    const navTabs = document.querySelectorAll('.nav-tab');
    const featureCards = document.querySelectorAll('.feature-card');
    const sections = document.querySelectorAll('.section');
    
    // Tab navigation
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetSection = tab.dataset.section;
            showSection(targetSection);
        });
    });
    
    // Feature card navigation
    featureCards.forEach(card => {
        card.addEventListener('click', () => {
            const targetSection = card.dataset.section;
            if (targetSection) {
                showSection(targetSection);
            }
        });
    });
}

function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        currentSection = sectionId;
        updateBreadcrumb(sectionId);
        updateNavTabs(sectionId);
    }
}

function updateBreadcrumb(sectionId) {
    const breadcrumb = document.getElementById('breadcrumb-path');
    const sectionNames = {
        'hero': 'Home',
        'configurator': 'Home > Product Configurator',
        'comparison': 'Home > Product Comparison',
        'parts': 'Home > Spare Parts',
        'calculator': 'Home > Energy Calculator',
        'booking': 'Home > Service Booking',
        'documentation': 'Home > Documentation',
        'dashboard': 'Home > IoT Dashboard'
    };
    breadcrumb.textContent = sectionNames[sectionId] || 'Home';
}

function updateNavTabs(sectionId) {
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.section === sectionId) {
            tab.classList.add('active');
        }
    });
}

// Persona selector
function initializePersonaSelector() {
    const personaTabs = document.querySelectorAll('.persona-tab');
    
    personaTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            personaTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentPersona = tab.dataset.persona;
            updatePersonaContent();
        });
    });
}

function updatePersonaContent() {
    // Update feature priorities based on persona
    const persona = appData.personas.find(p => p.name.toLowerCase().includes(currentPersona));
    if (persona) {
        console.log(`Switched to ${persona.name}. Primary features:`, persona.primaryFeatures);
        // Could update UI to highlight relevant features for this persona
    }
}

// Product Configurator
function initializeProductConfigurator() {
    const equipmentType = document.getElementById('equipment-type');
    const capacityRange = document.getElementById('capacity-range');
    const powerRequirements = document.getElementById('power-requirements');
    const accessoryCheckboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]');
    
    // Event listeners for real-time updates
    equipmentType.addEventListener('change', updateConfiguratorResults);
    capacityRange.addEventListener('change', updateConfiguratorResults);
    powerRequirements.addEventListener('change', updateConfiguratorResults);
    accessoryCheckboxes.forEach(cb => {
        cb.addEventListener('change', updateConfiguratorResults);
    });
}

function updateConfiguratorResults() {
    const equipmentType = document.getElementById('equipment-type').value;
    const capacityRange = document.getElementById('capacity-range').value;
    const powerRequirements = document.getElementById('power-requirements').value;
    const selectedAccessories = Array.from(document.querySelectorAll('.checkbox-group input:checked')).map(cb => cb.value);
    
    let filteredProducts = appData.products;
    
    // Filter by equipment type
    if (equipmentType) {
        filteredProducts = filteredProducts.filter(p => p.category === equipmentType);
    }
    
    // Filter by capacity (simplified logic)
    if (capacityRange) {
        const [min, max] = capacityRange.split('-').map(num => parseFloat(num));
        filteredProducts = filteredProducts.filter(p => {
            const capacity = parseFloat(p.capacity);
            return capacity >= min && capacity <= max;
        });
    }
    
    // Filter by power (simplified logic)
    if (powerRequirements) {
        const [min, max] = powerRequirements.split('-').map(num => parseFloat(num));
        filteredProducts = filteredProducts.filter(p => {
            const power = parseFloat(p.power);
            return power >= min && power <= max;
        });
    }
    
    displayConfiguratorResults(filteredProducts, selectedAccessories);
}

function displayConfiguratorResults(products, accessories) {
    const resultsContainer = document.getElementById('configurator-products');
    
    if (products.length === 0) {
        resultsContainer.innerHTML = '<p>No products match your criteria. Please adjust your selections.</p>';
        return;
    }
    
    resultsContainer.innerHTML = products.map(product => `
        <div class="product-item">
            <h4>${product.name}</h4>
            <div class="product-specs">
                <div class="spec-item"><strong>Power:</strong> ${product.power}</div>
                <div class="spec-item"><strong>Capacity:</strong> ${product.capacity}</div>
                <div class="spec-item"><strong>Efficiency:</strong> ${product.efficiency}</div>
                <div class="spec-item"><strong>Noise:</strong> ${product.noise}</div>
            </div>
            <div class="product-features">
                <strong>Features:</strong> ${product.features.join(', ')}
            </div>
            <div class="product-price">${product.price}</div>
            <button class="btn btn--primary btn--sm" onclick="addToComparison(${product.id})">Add to Compare</button>
        </div>
    `).join('');
}

// Product Comparison
function initializeProductComparison() {
    displayProductSelection();
}

function displayProductSelection() {
    const selectionContainer = document.getElementById('product-selection');
    
    selectionContainer.innerHTML = appData.products.map(product => `
        <div class="product-select-item" data-product-id="${product.id}" onclick="toggleProductSelection(${product.id})">
            <h4>${product.name}</h4>
            <p>${product.category}</p>
            <p>${product.price}</p>
        </div>
    `).join('');
}

function toggleProductSelection(productId) {
    const productElement = document.querySelector(`[data-product-id="${productId}"]`);
    const isSelected = selectedProducts.includes(productId);
    
    if (isSelected) {
        selectedProducts = selectedProducts.filter(id => id !== productId);
        productElement.classList.remove('selected');
    } else if (selectedProducts.length < 3) {
        selectedProducts.push(productId);
        productElement.classList.add('selected');
    } else {
        showMessage('You can only compare up to 3 products', 'error');
        return;
    }
    
    updateComparisonTable();
}

function addToComparison(productId) {
    if (!selectedProducts.includes(productId) && selectedProducts.length < 3) {
        selectedProducts.push(productId);
        showSection('comparison');
        updateComparisonTable();
        showMessage('Product added to comparison', 'success');
    } else {
        showMessage('Product already selected or comparison limit reached', 'error');
    }
}

function updateComparisonTable() {
    const table = document.getElementById('comparison-table');
    const tbody = document.getElementById('comparison-tbody');
    
    if (selectedProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">Select products to compare</td></tr>';
        return;
    }
    
    // Update headers
    selectedProducts.forEach((productId, index) => {
        const product = appData.products.find(p => p.id === productId);
        const header = document.getElementById(`product-${index + 1}-header`);
        header.textContent = product ? product.name : `Product ${index + 1}`;
    });
    
    // Clear unused headers
    for (let i = selectedProducts.length; i < 3; i++) {
        const header = document.getElementById(`product-${i + 1}-header`);
        header.textContent = `Product ${i + 1}`;
    }
    
    // Build comparison rows
    const specs = ['category', 'power', 'capacity', 'efficiency', 'noise', 'price'];
    const specLabels = {
        'category': 'Category',
        'power': 'Power',
        'capacity': 'Capacity',
        'efficiency': 'Efficiency',
        'noise': 'Noise Level',
        'price': 'Price'
    };
    
    tbody.innerHTML = specs.map(spec => {
        let row = `<tr><td><strong>${specLabels[spec]}</strong></td>`;
        
        for (let i = 0; i < 3; i++) {
            if (i < selectedProducts.length) {
                const product = appData.products.find(p => p.id === selectedProducts[i]);
                row += `<td>${product[spec] || '-'}</td>`;
            } else {
                row += `<td>-</td>`;
            }
        }
        
        row += '</tr>';
        return row;
    }).join('');
}

// Spare Parts Catalog
function initializeSpareParts() {
    const searchInput = document.getElementById('parts-search-input');
    const compatibilityFilter = document.getElementById('compatibility-filter');
    
    searchInput.addEventListener('input', filterSpareParts);
    compatibilityFilter.addEventListener('change', filterSpareParts);
    
    displaySpareParts(appData.spareParts);
}

function filterSpareParts() {
    const searchTerm = document.getElementById('parts-search-input').value.toLowerCase();
    const compatibilityFilter = document.getElementById('compatibility-filter').value;
    
    let filteredParts = appData.spareParts;
    
    // Search filter
    if (searchTerm) {
        filteredParts = filteredParts.filter(part => 
            part.name.toLowerCase().includes(searchTerm) || 
            part.partNumber.toLowerCase().includes(searchTerm)
        );
    }
    
    // Compatibility filter
    if (compatibilityFilter) {
        filteredParts = filteredParts.filter(part => 
            part.compatibility.includes(compatibilityFilter)
        );
    }
    
    displaySpareParts(filteredParts);
}

function displaySpareParts(parts) {
    const partsContainer = document.getElementById('parts-list');
    
    partsContainer.innerHTML = parts.map(part => `
        <div class="part-item">
            <div class="part-header">
                <div class="part-number">${part.partNumber}</div>
                <div class="part-stock ${part.stock.toLowerCase().replace(' ', '-')}">${part.stock}</div>
            </div>
            <h4>${part.name}</h4>
            <div class="part-compatibility">
                Compatible with: ${part.compatibility.join(', ')}
            </div>
            <div class="part-price">${part.price}</div>
            <button class="btn btn--primary btn--sm" onclick="orderPart('${part.partNumber}')">Order Part</button>
        </div>
    `).join('');
}

function orderPart(partNumber) {
    showMessage(`Part ${partNumber} added to cart`, 'success');
}

// Energy Calculator
function initializeEnergyCalculator() {
    const calculateBtn = document.getElementById('calculate-savings');
    calculateBtn.addEventListener('click', calculateEnergySavings);
}

function calculateEnergySavings() {
    const currentPower = parseFloat(document.getElementById('current-power').value);
    const operatingHours = parseFloat(document.getElementById('operating-hours').value);
    const energyCost = parseFloat(document.getElementById('energy-cost').value);
    const efficiencyImprovement = parseFloat(document.getElementById('efficiency-improvement').value);
    
    if (!currentPower || !operatingHours || !energyCost || !efficiencyImprovement) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Calculations
    const annualEnergyConsumption = currentPower * operatingHours * 365; // kWh per year
    const annualEnergySavings = annualEnergyConsumption * (efficiencyImprovement / 100);
    const annualCostSavings = annualEnergySavings * energyCost;
    const equipmentCost = 50000; // Estimated equipment cost
    const roiPeriod = equipmentCost / annualCostSavings;
    
    // Display results
    document.getElementById('annual-energy-savings').textContent = `${Math.round(annualEnergySavings).toLocaleString()} kWh`;
    document.getElementById('annual-cost-savings').textContent = `$${Math.round(annualCostSavings).toLocaleString()}`;
    document.getElementById('roi-period').textContent = `${roiPeriod.toFixed(1)} years`;
    
    document.getElementById('calculator-results').classList.remove('hidden');
}

// Service Booking
function initializeServiceBooking() {
    const serviceTypeSelect = document.getElementById('service-type');
    const bookBtn = document.getElementById('book-service');
    
    // Populate service types
    serviceTypeSelect.innerHTML = '<option value="">Select service type</option>' +
        appData.serviceTypes.map(type => `<option value="${type}">${type}</option>`).join('');
    
    bookBtn.addEventListener('click', bookService);
}

function bookService() {
    const serviceType = document.getElementById('service-type').value;
    const equipment = document.getElementById('equipment-info').value;
    const date = document.getElementById('service-date').value;
    const timeSlot = document.getElementById('time-slot').value;
    
    if (!serviceType || !equipment || !date || !timeSlot) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    showMessage(`Service booking confirmed for ${date} at ${timeSlot}`, 'success');
    
    // Reset form
    document.querySelector('.booking__form').reset();
}

// Documentation Hub
function initializeDocumentation() {
    const categoryFilter = document.getElementById('doc-category');
    const typeFilter = document.getElementById('doc-type');
    const bulkDownloadBtn = document.getElementById('bulk-download');
    
    categoryFilter.addEventListener('change', filterDocuments);
    typeFilter.addEventListener('change', filterDocuments);
    bulkDownloadBtn.addEventListener('click', bulkDownload);
    
    displayDocuments(appData.documents);
}

function filterDocuments() {
    const categoryFilter = document.getElementById('doc-category').value;
    const typeFilter = document.getElementById('doc-type').value;
    
    let filteredDocs = appData.documents;
    
    if (categoryFilter) {
        filteredDocs = filteredDocs.filter(doc => doc.category === categoryFilter);
    }
    
    if (typeFilter) {
        filteredDocs = filteredDocs.filter(doc => doc.type === typeFilter);
    }
    
    displayDocuments(filteredDocs);
}

function displayDocuments(documents) {
    const docsContainer = document.getElementById('document-list');
    
    docsContainer.innerHTML = documents.map(doc => `
        <div class="document-item">
            <input type="checkbox" value="${doc.id}" onchange="toggleDocumentSelection(${doc.id})">
            <div class="document-info">
                <div class="document-name">${doc.name}</div>
                <div class="document-meta">
                    <span>${doc.type}</span>
                    <span>${doc.category}</span>
                    <span>${doc.size}</span>
                    <span>${doc.format}</span>
                </div>
            </div>
            <div class="document-actions">
                <button class="btn btn--sm btn--outline" onclick="downloadDocument(${doc.id})">Download</button>
                <button class="btn btn--sm btn--secondary" onclick="viewDocument(${doc.id})">View</button>
            </div>
        </div>
    `).join('');
}

function toggleDocumentSelection(docId) {
    const checkbox = document.querySelector(`input[value="${docId}"]`);
    if (checkbox.checked) {
        selectedDocuments.push(docId);
    } else {
        selectedDocuments = selectedDocuments.filter(id => id !== docId);
    }
}

function downloadDocument(docId) {
    const doc = appData.documents.find(d => d.id === docId);
    showMessage(`Downloading ${doc.name}...`, 'success');
}

function viewDocument(docId) {
    const doc = appData.documents.find(d => d.id === docId);
    showMessage(`Opening ${doc.name} in new window...`, 'success');
}

function bulkDownload() {
    if (selectedDocuments.length === 0) {
        showMessage('Please select documents to download', 'error');
        return;
    }
    
    showMessage(`Preparing ${selectedDocuments.length} documents for download...`, 'success');
    selectedDocuments = [];
    
    // Uncheck all checkboxes
    document.querySelectorAll('#document-list input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });
}

// IoT Dashboard
function initializeDashboard() {
    updateDashboardSummary();
    createEfficiencyChart();
    displayAssets();
}

function updateDashboardSummary() {
    const totalAssets = appData.assetData.length;
    const runningAssets = appData.assetData.filter(asset => asset.status === 'Running').length;
    const warningAssets = appData.assetData.filter(asset => asset.status === 'Warning').length;
    const avgEfficiency = appData.assetData.reduce((sum, asset) => sum + asset.efficiency, 0) / totalAssets;
    
    document.getElementById('total-assets').textContent = totalAssets;
    document.getElementById('running-assets').textContent = runningAssets;
    document.getElementById('warning-assets').textContent = warningAssets;
    document.getElementById('avg-efficiency').textContent = `${avgEfficiency.toFixed(1)}%`;
}

function createEfficiencyChart() {
    const ctx = document.getElementById('efficiency-chart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'Efficiency %',
                data: [85, 87, 84, 89, 86, 88, 87],
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 80,
                    max: 95
                }
            }
        }
    });
}

function displayAssets() {
    const assetsContainer = document.getElementById('asset-list');
    
    assetsContainer.innerHTML = appData.assetData.map(asset => `
        <div class="asset-item">
            <div class="asset-header">
                <div class="asset-name">${asset.name}</div>
                <div class="asset-status ${asset.status.toLowerCase()}">${asset.status}</div>
            </div>
            <div class="asset-metrics">
                <div><strong>Health:</strong> ${asset.health}%</div>
                <div><strong>Efficiency:</strong> ${asset.efficiency}%</div>
                <div><strong>Run Hours:</strong> ${asset.runHours.toLocaleString()}</div>
            </div>
            <div class="asset-alerts">
                <h5>Alerts:</h5>
                ${asset.alerts.length > 0 ? 
                    asset.alerts.map(alert => `<div class="alert-item">⚠ ${alert}</div>`).join('') :
                    '<div class="alert-item">No alerts</div>'
                }
            </div>
        </div>
    `).join('');
}

// Chat System
function initializeChat() {
    const chatToggle = document.getElementById('chat-toggle');
    const chatClose = document.getElementById('chat-close');
    const chatSend = document.getElementById('chat-send');
    const chatInput = document.getElementById('chat-input');
    const quickActions = document.querySelectorAll('.quick-action');
    
    chatToggle.addEventListener('click', toggleChat);
    chatClose.addEventListener('click', toggleChat);
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    quickActions.forEach(action => {
        action.addEventListener('click', () => {
            const actionType = action.dataset.action;
            sendQuickMessage(actionType);
        });
    });
}

function toggleChat() {
    const chatContainer = document.getElementById('chat-container');
    chatOpen = !chatOpen;
    
    if (chatOpen) {
        chatContainer.classList.remove('hidden');
    } else {
        chatContainer.classList.add('hidden');
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const response = "Thank you for your message. Our team will get back to you shortly.";
        addChatMessage(response, 'bot');
    }, 1000);
}

function sendQuickMessage(actionType) {
    const response = appData.chatResponses[actionType];
    if (response) {
        addChatMessage(response, 'bot');
    }
}

function addChatMessage(message, sender) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.textContent = message;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}

function performSearch() {
    const searchTerm = document.querySelector('.search-input').value;
    if (searchTerm.trim()) {
        showMessage(`Searching for "${searchTerm}"...`, 'success');
        // In a real implementation, this would perform actual search
    }
}

// Utility functions
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.textContent = message;
    
    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}