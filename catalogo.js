const CATEGORIES = ["Limpiadores de superficies","Lavavajillas","Accesorios de limpieza","Detergentes y cuidado de ropa","Cloro y desinfectantes","Higiene personal","Papel y servilletas"];
const PRODUCTS = [
  {
    "id": "PC-001",
    "name": "Limpiavidrios Estrella",
    "brand": "Estrella",
    "category": "Limpiadores de superficies",
    "presentation": "600 ml",
    "image": "assets/productos/PC-001.webp"
  },
  {
    "id": "PC-002",
    "name": "Desengrasante de cocina Estrella",
    "brand": "Estrella",
    "category": "Limpiadores de superficies",
    "presentation": "550 ml",
    "image": "assets/productos/PC-002.webp"
  },
  {
    "id": "PC-003",
    "name": "Estrella Baño Elimina Sarro",
    "brand": "Estrella",
    "category": "Limpiadores de superficies",
    "presentation": "550 ml",
    "image": "assets/productos/PC-003.webp"
  },
  {
    "id": "PC-004",
    "name": "Cera Cril Krik naranja",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "3800 ml",
    "image": "assets/productos/PC-004.webp"
  },
  {
    "id": "PC-005",
    "name": "Lavavajillas Ozz",
    "brand": "Ozz",
    "category": "Lavavajillas",
    "presentation": "3785 ml",
    "image": "assets/productos/PC-005.webp"
  },
  {
    "id": "PC-006",
    "name": "Escobas de colores",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-006.webp"
  },
  {
    "id": "PC-007",
    "name": "Limpiavidrios Krik Máximo Brillo",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "3800 ml",
    "image": "assets/productos/PC-007.webp"
  },
  {
    "id": "PC-008",
    "name": "Detergente Dersa floral con bicarbonato",
    "brand": "Dersa",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "360 g",
    "image": "assets/productos/PC-008.webp"
  },
  {
    "id": "PC-009",
    "name": "Suavizante GOL frutos rojos",
    "brand": "GOL",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "",
    "image": "assets/productos/PC-009.webp"
  },
  {
    "id": "PC-010",
    "name": "Bomba de desagüe ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-010.webp"
  },
  {
    "id": "PC-011",
    "name": "Cloro Krik 100 súper concentrado",
    "brand": "Krik",
    "category": "Cloro y desinfectantes",
    "presentation": "",
    "image": "assets/productos/PC-011.webp"
  },
  {
    "id": "PC-012",
    "name": "Cloro multiusos Estrella",
    "brand": "Estrella",
    "category": "Cloro y desinfectantes",
    "presentation": "",
    "image": "assets/productos/PC-012.webp"
  },
  {
    "id": "PC-013",
    "name": "Desinfectante Sansón eucalipto",
    "brand": "Sansón",
    "category": "Cloro y desinfectantes",
    "presentation": "500 ml",
    "image": "assets/productos/PC-013.webp"
  },
  {
    "id": "PC-014",
    "name": "Fabuloso Ultra Frescura lavanda",
    "brand": "Fabuloso",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-014.webp"
  },
  {
    "id": "PC-015",
    "name": "Fabuloso Ultra Frescura rosa",
    "brand": "Fabuloso",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-015.webp"
  },
  {
    "id": "PC-016",
    "name": "Krik Viruta Líquida",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-016.webp"
  },
  {
    "id": "PC-017",
    "name": "Botellas rociadoras azul y blanca",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-017.webp"
  },
  {
    "id": "PC-018",
    "name": "Colgate Triple Acción",
    "brand": "Colgate",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-018.webp"
  },
  {
    "id": "PC-019",
    "name": "Cepillo de lavar rosa ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-019.webp"
  },
  {
    "id": "PC-020",
    "name": "Champú KIYÚ romero y manzana",
    "brand": "KIYÚ",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-020.webp"
  },
  {
    "id": "PC-021",
    "name": "Balde rojo con escurridor",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-021.webp"
  },
  {
    "id": "PC-022",
    "name": "Desinfectante Sansón lavanda",
    "brand": "Sansón",
    "category": "Cloro y desinfectantes",
    "presentation": "1 L",
    "image": "assets/productos/PC-022.webp"
  },
  {
    "id": "PC-023",
    "name": "Detergente Líder limón",
    "brand": "Líder",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "500 g",
    "image": "assets/productos/PC-023.webp"
  },
  {
    "id": "PC-024",
    "name": "Papel higiénico Elite Suave y Resistente",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "12 rollos",
    "image": "assets/productos/PC-024.webp"
  },
  {
    "id": "PC-025",
    "name": "Jabón Estrella Cloro 4 en 1",
    "brand": "Estrella",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "",
    "image": "assets/productos/PC-025.webp"
  },
  {
    "id": "PC-026",
    "name": "Pastillas limpiainodoro Vicky Cristalino",
    "brand": "Vicky",
    "category": "Limpiadores de superficies",
    "presentation": "2 pastillas",
    "image": "assets/productos/PC-026.webp"
  },
  {
    "id": "PC-027",
    "name": "Escobillero sanitario blanco ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-027.webp"
  },
  {
    "id": "PC-028",
    "name": "Cloro concentrado Ozz",
    "brand": "Ozz",
    "category": "Cloro y desinfectantes",
    "presentation": "",
    "image": "assets/productos/PC-028.webp"
  },
  {
    "id": "PC-029",
    "name": "Jabón líquido antibacterial Dr. Clean durazno",
    "brand": "Dr. Clean",
    "category": "Higiene personal",
    "presentation": "3.8 L",
    "image": "assets/productos/PC-029.webp"
  },
  {
    "id": "PC-030",
    "name": "Jabones líquidos KIYÚ avena y frutos rojos",
    "brand": "KIYÚ",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-030.webp"
  },
  {
    "id": "PC-031",
    "name": "Jabones Palmolive Naturals",
    "brand": "Palmolive",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-031.webp"
  },
  {
    "id": "PC-032",
    "name": "Limpiavidrios Ozz",
    "brand": "Ozz",
    "category": "Limpiadores de superficies",
    "presentation": "3785 ml",
    "image": "assets/productos/PC-032.webp"
  },
  {
    "id": "PC-033",
    "name": "Paño húmedo Estrella súper absorbente",
    "brand": "Estrella",
    "category": "Accesorios de limpieza",
    "presentation": "1 unidad",
    "image": "assets/productos/PC-033.webp"
  },
  {
    "id": "PC-034",
    "name": "Paños Estrella súper absorbentes",
    "brand": "Estrella",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-034.webp"
  },
  {
    "id": "PC-035",
    "name": "Fibra verde ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-035.webp"
  },
  {
    "id": "PC-036",
    "name": "Jabón Top Combi lavanda",
    "brand": "Top Combi",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "230 g",
    "image": "assets/productos/PC-036.webp"
  },
  {
    "id": "PC-037",
    "name": "Servilletas Elite Professional Excellence",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-037.webp"
  },
  {
    "id": "PC-038",
    "name": "Servilletas Elite Ultra Suave",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-038.webp"
  },
  {
    "id": "PC-039",
    "name": "Servilletas Fantasía naturales",
    "brand": "Fantasía",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-039.webp"
  },
  {
    "id": "PC-040",
    "name": "Servilletas Nova Clásica",
    "brand": "Nova",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-040.webp"
  },
  {
    "id": "PC-041",
    "name": "Papel higiénico Eco aloe",
    "brand": "Eco",
    "category": "Papel y servilletas",
    "presentation": "",
    "image": "assets/productos/PC-041.webp"
  },
  {
    "id": "PC-042",
    "name": "Papel higiénico Elite Triple Beneficio",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "4 rollos",
    "image": "assets/productos/PC-042.webp"
  },
  {
    "id": "PC-043",
    "name": "Papel higiénico Elite Soft & Strong",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "6 rollos",
    "image": "assets/productos/PC-043.webp"
  },
  {
    "id": "PC-044",
    "name": "Jabones Jolly manzanilla",
    "brand": "Jolly",
    "category": "Higiene personal",
    "presentation": "6 jabones",
    "image": "assets/productos/PC-044.webp"
  },
  {
    "id": "PC-045",
    "name": "Fabuloso Ultra Frescura floral",
    "brand": "Fabuloso",
    "category": "Limpiadores de superficies",
    "presentation": "240 ml",
    "image": "assets/productos/PC-045.webp"
  },
  {
    "id": "PC-046",
    "name": "Krik Destapol",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-046.webp"
  },
  {
    "id": "PC-047",
    "name": "Recogedores ProdelSol de colores",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-047.webp"
  },
  {
    "id": "PC-048",
    "name": "Papel higiénico Elite Mega Rollo Soft & Strong",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "1 rollo",
    "image": "assets/productos/PC-048.webp"
  },
  {
    "id": "PC-049",
    "name": "Papel higiénico Babysan Jumbo extra suave",
    "brand": "Babysan",
    "category": "Papel y servilletas",
    "presentation": "1 rollo",
    "image": "assets/productos/PC-049.webp"
  },
  {
    "id": "PC-050",
    "name": "Tacho Urban rojo con pedal",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-050.webp"
  },
  {
    "id": "PC-051",
    "name": "Crema lavavajillas Estrella limón y avena",
    "brand": "Estrella",
    "category": "Lavavajillas",
    "presentation": "",
    "image": "assets/productos/PC-051.webp"
  },
  {
    "id": "PC-052",
    "name": "Trapeadores ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-052.webp"
  },
  {
    "id": "PC-053",
    "name": "Crema lavavajillas LAVA",
    "brand": "LAVA",
    "category": "Lavavajillas",
    "presentation": "",
    "image": "assets/productos/PC-053.webp"
  },
  {
    "id": "PC-054",
    "name": "Crema lavavajillas Sansón",
    "brand": "Sansón",
    "category": "Lavavajillas",
    "presentation": "",
    "image": "assets/productos/PC-054.webp"
  }
];
