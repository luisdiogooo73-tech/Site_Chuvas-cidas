const map = L.map('map').setView([20, 0], 2);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

const locais = [
    { coords: [35, 105], nome: 'China', desc: 'Alta emissão de SO₂ devido à queima de carvão em usinas e indústrias.', intensidade: 'alta' },
    { coords: [20, 78], nome: 'Índia', desc: 'Chuva ácida afeta monumentos como o Taj Mahal, corroendo o mármore.', intensidade: 'alta' },
    { coords: [50, 10], nome: 'Europa', desc: 'Regiões industriais da Alemanha, Polônia e Reino Unido sofrem com precipitação ácida.', intensidade: 'média' },
    { coords: [40, -100], nome: 'América do Norte', desc: 'Nordeste dos EUA e sudeste do Canadá: áreas com histórico de lagos acidificados.', intensidade: 'média' },
    { coords: [-23, -46], nome: 'Brasil (São Paulo)', desc: 'Chuva ácida em áreas urbanas e industriais, como Cubatão e capital paulista.', intensidade: 'baixa' }
];

function getColor(intensidade) {
    if (intensidade === 'alta') return '#c62828';
    if (intensidade === 'média') return '#ef6c00';
    return '#2e7d32';
}

locais.forEach(local => {
    const icon = L.divIcon({
        className: '',
        html: `<div class="custom-marker" style="background:${getColor(local.intensidade)};"><span>💧</span></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 30]
    });
    L.marker(local.coords, { icon }).addTo(map)
        .bindPopup(`<strong>${local.nome}</strong><br>${local.desc}`);
    const radius = local.intensidade === 'alta' ? 400000 : local.intensidade === 'média' ? 250000 : 150000;
    L.circle(local.coords, {
        radius: radius,
        color: getColor(local.intensidade),
        fillColor: getColor(local.intensidade),
        fillOpacity: 0.1,
        weight: 1
    }).addTo(map);
});
