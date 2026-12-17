const CATEGORIES = ["Limpiadores de superficies","Lavavajillas","Accesorios de limpieza","Detergentes y cuidado de ropa","Cloro y desinfectantes","Higiene personal","Papel y servilletas"];
const PRODUCTS = [
  {
    "id": "PC-001",
    "name": "Limpiavidrios Estrella",
    "brand": "Estrella",
    "category": "Limpiadores de superficies",
    "presentation": "600 ml",
    "image": "assets/productos/PC-001.webp",
    "description": "Limpiavidrios con atomizador y fórmula antiempañante.",
    "variants": false
  },
  {
    "id": "PC-002",
    "name": "Desengrasante de cocina Estrella",
    "brand": "Estrella",
    "category": "Limpiadores de superficies",
    "presentation": "550 ml",
    "image": "assets/productos/PC-002.webp",
    "description": "Desengrasante de cocina con atomizador y poder cítrico.",
    "variants": false
  },
  {
    "id": "PC-003",
    "name": "Estrella Baño Elimina Sarro",
    "brand": "Estrella",
    "category": "Limpiadores de superficies",
    "presentation": "550 ml",
    "image": "assets/productos/PC-003.webp",
    "description": "Limpiador de baño con atomizador para remover sarro y manchas difíciles.",
    "variants": false
  },
  {
    "id": "PC-004",
    "name": "Cera Cril Krik naranja",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "3800 ml",
    "image": "assets/productos/PC-004.webp",
    "description": "Cera líquida para pisos con aroma a naranja.",
    "variants": false
  },
  {
    "id": "PC-005",
    "name": "Lavavajillas Ozz",
    "brand": "Ozz",
    "category": "Lavavajillas",
    "presentation": "3785 ml",
    "image": "assets/productos/PC-005.webp",
    "description": "Lavavajillas líquido para vajilla y utensilios de cocina.",
    "variants": false
  },
  {
    "id": "PC-006",
    "name": "Escobas de colores",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-006.webp",
    "description": "Escobas para barrer pisos, en distintos colores.",
    "variants": true
  },
  {
    "id": "PC-007",
    "name": "Limpiavidrios Krik Máximo Brillo",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "3800 ml",
    "image": "assets/productos/PC-007.webp",
    "description": "Limpiavidrios líquido para la limpieza de superficies de vidrio.",
    "variants": false
  },
  {
    "id": "PC-008",
    "name": "Detergente Dersa floral con bicarbonato",
    "brand": "Dersa",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "360 g",
    "image": "assets/productos/PC-008.webp",
    "description": "Detergente en polvo con aroma floral y bicarbonato.",
    "variants": false
  },
  {
    "id": "PC-009",
    "name": "Suavizante GOL frutos rojos",
    "brand": "GOL",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "",
    "image": "assets/productos/PC-009.webp",
    "description": "Suavizante para ropa con aroma a frutos rojos.",
    "variants": false
  },
  {
    "id": "PC-010",
    "name": "Bomba de desagüe ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-010.webp",
    "description": "Bomba manual de succión para desagües.",
    "variants": false
  },
  {
    "id": "PC-011",
    "name": "Cloro Krik 100 súper concentrado",
    "brand": "Krik",
    "category": "Cloro y desinfectantes",
    "presentation": "",
    "image": "assets/productos/PC-011.webp",
    "description": "Cloro líquido súper concentrado para limpieza, según las indicaciones del envase.",
    "variants": false
  },
  {
    "id": "PC-012",
    "name": "Cloro multiusos Estrella",
    "brand": "Estrella",
    "category": "Cloro y desinfectantes",
    "presentation": "",
    "image": "assets/productos/PC-012.webp",
    "description": "Cloro líquido multiusos para limpieza, según las indicaciones del envase.",
    "variants": false
  },
  {
    "id": "PC-013",
    "name": "Desinfectante Sansón eucalipto",
    "brand": "Sansón",
    "category": "Cloro y desinfectantes",
    "presentation": "500 ml",
    "image": "assets/productos/PC-013.webp",
    "description": "Desinfectante líquido con aroma a eucalipto.",
    "variants": false
  },
  {
    "id": "PC-014",
    "name": "Fabuloso Ultra Frescura lavanda",
    "brand": "Fabuloso",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-014.webp",
    "description": "Limpiador líquido con fragancia de lavanda.",
    "variants": false
  },
  {
    "id": "PC-015",
    "name": "Fabuloso Ultra Frescura rosa",
    "brand": "Fabuloso",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-015.webp",
    "description": "Limpiador líquido con aroma de bebé, de color rosa.",
    "variants": false
  },
  {
    "id": "PC-016",
    "name": "Krik Viruta Líquida",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-016.webp",
    "description": "Limpiador líquido para pisos de madera no lacada, según la etiqueta.",
    "variants": false
  },
  {
    "id": "PC-017",
    "name": "Botellas rociadoras azul y blanca",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-017.webp",
    "description": "Atomizadores recargables en diferentes colores.",
    "variants": true
  },
  {
    "id": "PC-018",
    "name": "Colgate Triple Acción",
    "brand": "Colgate",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-018.webp",
    "description": "Crema dental Colgate Triple Acción.",
    "variants": false
  },
  {
    "id": "PC-019",
    "name": "Cepillo de lavar rosa ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-019.webp",
    "description": "Cepillo manual con asa para tareas de limpieza.",
    "variants": false
  },
  {
    "id": "PC-020",
    "name": "Champú KIYÚ romero y manzana",
    "brand": "KIYÚ",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-020.webp",
    "description": "Champús de romero y de manzana, té verde y menta.",
    "variants": true
  },
  {
    "id": "PC-021",
    "name": "Balde rojo con escurridor",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-021.webp",
    "description": "Balde para trapeador con escurridor incorporado.",
    "variants": false
  },
  {
    "id": "PC-022",
    "name": "Desinfectante Sansón lavanda",
    "brand": "Sansón",
    "category": "Cloro y desinfectantes",
    "presentation": "1 L",
    "image": "assets/productos/PC-022.webp",
    "description": "Desinfectante líquido concentrado con aroma a lavanda.",
    "variants": false
  },
  {
    "id": "PC-023",
    "name": "Detergente Líder limón",
    "brand": "Líder",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "500 g",
    "image": "assets/productos/PC-023.webp",
    "description": "Detergente en polvo multiusos con fragancia a limón.",
    "variants": false
  },
  {
    "id": "PC-024",
    "name": "Papel higiénico Elite Suave y Resistente",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "12 rollos",
    "image": "assets/productos/PC-024.webp",
    "description": "Papel higiénico suave y resistente, en paquete.",
    "variants": false
  },
  {
    "id": "PC-025",
    "name": "Jabón Estrella Cloro 4 en 1",
    "brand": "Estrella",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "",
    "image": "assets/productos/PC-025.webp",
    "description": "Jabón de limpieza Estrella Cloro 4 en 1.",
    "variants": false
  },
  {
    "id": "PC-026",
    "name": "Pastillas limpiainodoro Vicky Cristalino",
    "brand": "Vicky",
    "category": "Limpiadores de superficies",
    "presentation": "2 pastillas",
    "image": "assets/productos/PC-026.webp",
    "description": "Pastillas limpiadoras para inodoro.",
    "variants": false
  },
  {
    "id": "PC-027",
    "name": "Escobillero sanitario blanco ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-027.webp",
    "description": "Cepillo para inodoro con soporte.",
    "variants": false
  },
  {
    "id": "PC-028",
    "name": "Cloro concentrado Ozz",
    "brand": "Ozz",
    "category": "Cloro y desinfectantes",
    "presentation": "",
    "image": "assets/productos/PC-028.webp",
    "description": "Cloro líquido concentrado, según las indicaciones del envase.",
    "variants": false
  },
  {
    "id": "PC-029",
    "name": "Jabón líquido antibacterial Dr. Clean durazno",
    "brand": "Dr. Clean",
    "category": "Higiene personal",
    "presentation": "3.8 L",
    "image": "assets/productos/PC-029.webp",
    "description": "Jabón líquido para manos y cuerpo con aroma a durazno.",
    "variants": false
  },
  {
    "id": "PC-030",
    "name": "Jabones líquidos KIYÚ avena y frutos rojos",
    "brand": "KIYÚ",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-030.webp",
    "description": "Jabones líquidos con dispensador en distintas fragancias.",
    "variants": true
  },
  {
    "id": "PC-031",
    "name": "Jabones Palmolive Naturals",
    "brand": "Palmolive",
    "category": "Higiene personal",
    "presentation": "",
    "image": "assets/productos/PC-031.webp",
    "description": "Jabones en barra Palmolive Naturals en distintas variedades.",
    "variants": true
  },
  {
    "id": "PC-032",
    "name": "Limpiavidrios Ozz",
    "brand": "Ozz",
    "category": "Limpiadores de superficies",
    "presentation": "3785 ml",
    "image": "assets/productos/PC-032.webp",
    "description": "Limpiavidrios líquido para superficies de vidrio.",
    "variants": false
  },
  {
    "id": "PC-033",
    "name": "Paño húmedo Estrella súper absorbente",
    "brand": "Estrella",
    "category": "Accesorios de limpieza",
    "presentation": "1 unidad",
    "image": "assets/productos/PC-033.webp",
    "description": "Paño húmedo absorbente para tareas de limpieza.",
    "variants": false
  },
  {
    "id": "PC-034",
    "name": "Paños Estrella súper absorbentes",
    "brand": "Estrella",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-034.webp",
    "description": "Paños absorbentes para limpieza de superficies.",
    "variants": false
  },
  {
    "id": "PC-035",
    "name": "Fibra verde ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-035.webp",
    "description": "Fibras verdes para tareas de limpieza.",
    "variants": false
  },
  {
    "id": "PC-036",
    "name": "Jabón Top Combi lavanda",
    "brand": "Top Combi",
    "category": "Detergentes y cuidado de ropa",
    "presentation": "230 g",
    "image": "assets/productos/PC-036.webp",
    "description": "Jabón con detergente y bicarbonato, con aroma a lavanda.",
    "variants": false
  },
  {
    "id": "PC-037",
    "name": "Servilletas Elite Professional Excellence",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-037.webp",
    "description": "Servilletas de una hoja dobladas en cuatro.",
    "variants": false
  },
  {
    "id": "PC-038",
    "name": "Servilletas Elite Ultra Suave",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-038.webp",
    "description": "Servilletas de papel Ultra Suave.",
    "variants": false
  },
  {
    "id": "PC-039",
    "name": "Servilletas Fantasía naturales",
    "brand": "Fantasía",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-039.webp",
    "description": "Servilletas de papel de fibras de origen natural.",
    "variants": false
  },
  {
    "id": "PC-040",
    "name": "Servilletas Nova Clásica",
    "brand": "Nova",
    "category": "Papel y servilletas",
    "presentation": "100 unidades",
    "image": "assets/productos/PC-040.webp",
    "description": "Servilletas de papel de la línea Clásica.",
    "variants": false
  },
  {
    "id": "PC-041",
    "name": "Papel higiénico Eco aloe",
    "brand": "Eco",
    "category": "Papel y servilletas",
    "presentation": "",
    "image": "assets/productos/PC-041.webp",
    "description": "Papel higiénico de la línea Eco con aloe.",
    "variants": false
  },
  {
    "id": "PC-042",
    "name": "Papel higiénico Elite Triple Beneficio",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "4 rollos",
    "image": "assets/productos/PC-042.webp",
    "description": "Papel higiénico Elite Triple Beneficio en paquete.",
    "variants": false
  },
  {
    "id": "PC-043",
    "name": "Papel higiénico Elite Soft & Strong",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "6 rollos",
    "image": "assets/productos/PC-043.webp",
    "description": "Papel higiénico de suavidad acolchonada.",
    "variants": false
  },
  {
    "id": "PC-044",
    "name": "Jabones Jolly manzanilla",
    "brand": "Jolly",
    "category": "Higiene personal",
    "presentation": "6 jabones",
    "image": "assets/productos/PC-044.webp",
    "description": "Paquete de jabones en barra de manzanilla.",
    "variants": false
  },
  {
    "id": "PC-045",
    "name": "Fabuloso Ultra Frescura floral",
    "brand": "Fabuloso",
    "category": "Limpiadores de superficies",
    "presentation": "240 ml",
    "image": "assets/productos/PC-045.webp",
    "description": "Limpiador líquido floral en bolsa con tapa.",
    "variants": false
  },
  {
    "id": "PC-046",
    "name": "Krik Destapol",
    "brand": "Krik",
    "category": "Limpiadores de superficies",
    "presentation": "",
    "image": "assets/productos/PC-046.webp",
    "description": "Productos destapacaños en distintas presentaciones, según indicaciones del envase.",
    "variants": true
  },
  {
    "id": "PC-047",
    "name": "Recogedores ProdelSol de colores",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-047.webp",
    "description": "Recogedores con mango, en distintos colores.",
    "variants": true
  },
  {
    "id": "PC-048",
    "name": "Papel higiénico Elite Mega Rollo Soft & Strong",
    "brand": "Elite",
    "category": "Papel y servilletas",
    "presentation": "1 rollo",
    "image": "assets/productos/PC-048.webp",
    "description": "Papel higiénico Elite Soft & Strong en presentación Mega Rollo.",
    "variants": false
  },
  {
    "id": "PC-049",
    "name": "Papel higiénico Babysan Jumbo extra suave",
    "brand": "Babysan",
    "category": "Papel y servilletas",
    "presentation": "1 rollo",
    "image": "assets/productos/PC-049.webp",
    "description": "Rollo de papel higiénico de presentación Jumbo.",
    "variants": false
  },
  {
    "id": "PC-050",
    "name": "Tacho Urban rojo con pedal",
    "brand": "",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-050.webp",
    "description": "Tacho de residuos con tapa y pedal.",
    "variants": false
  },
  {
    "id": "PC-051",
    "name": "Crema lavavajillas Estrella limón y avena",
    "brand": "Estrella",
    "category": "Lavavajillas",
    "presentation": "",
    "image": "assets/productos/PC-051.webp",
    "description": "Cremas lavavajillas en variedades limón y avena.",
    "variants": true
  },
  {
    "id": "PC-052",
    "name": "Trapeadores ProdelSol",
    "brand": "ProdelSol",
    "category": "Accesorios de limpieza",
    "presentation": "",
    "image": "assets/productos/PC-052.webp",
    "description": "Trapeadores de distintos materiales y presentaciones.",
    "variants": true
  },
  {
    "id": "PC-053",
    "name": "Crema lavavajillas LAVA",
    "brand": "LAVA",
    "category": "Lavavajillas",
    "presentation": "",
    "image": "assets/productos/PC-053.webp",
    "description": "Cremas lavavajillas de distintas variedades.",
    "variants": true
  },
  {
    "id": "PC-054",
    "name": "Crema lavavajillas Sansón",
    "brand": "Sansón",
    "category": "Lavavajillas",
    "presentation": "",
    "image": "assets/productos/PC-054.webp",
    "description": "Cremas lavavajillas Sansón de distintas variedades.",
    "variants": true
  }
];
