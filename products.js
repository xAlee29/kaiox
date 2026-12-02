const PRODUCTS = [
  {
    id: 'cacao-melena',
    name: 'Cacao Melena',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/cacao-melena-1.webp',
    type: 'cacao',
    typeLabel: 'Blend de cacao',
    benefit: 'Foco y claridad',
    intentions: ['Foco'],
    ingredients: 'Cacao + Melena de León + cardamomo',
    price: 68000,
    description: 'Cacao puro de Mesoamérica combinado con Melena de León de cuerpo fructífero liofilizado y un toque aromático de cardamomo. Ideal para sostener la concentración sin nerviosismo.'
  },
  {
    id: 'cacao-reishi',
    name: 'Cacao Reishi',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/cacao-reishi-1.webp',
    type: 'cacao',
    typeLabel: 'Blend de cacao',
    benefit: 'Calma y equilibrio',
    intentions: ['Calma', 'Descanso'],
    ingredients: 'Cacao + Reishi + especias chai',
    price: 68000,
    description: 'Una taza cálida y especiada para bajar un cambio al final del día. Reishi orgánico junto a cacao no alcalinizado y especias chai.'
  },
  {
    id: 'cacao-matcha',
    name: 'Cacao Matcha',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/cacao-matcha-1.webp',
    type: 'cacao',
    typeLabel: 'Blend de cacao',
    benefit: 'Energía y foco',
    intentions: ['Energía', 'Foco'],
    ingredients: 'Cacao + Matcha + jengibre',
    price: 68000,
    description: 'Energía limpia y sostenida para reemplazar tu segundo café. El matcha aporta L-teanina para un estado de alerta sereno.'
  },
  {
    id: 'synergy-cacao',
    name: 'Synergy Cacao',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/cacao-sinergy-1.webp',
    type: 'cacao',
    typeLabel: 'Blend de cacao',
    benefit: 'Todo en uno',
    intentions: ['Energía', 'Foco', 'Calma'],
    ingredients: 'Cacao + Melena de León + Reishi + Maca',
    price: 75000,
    description: 'Nuestra fórmula más completa: combina foco cognitivo, equilibrio adaptógeno y vitalidad en una sola taza.'
  },
  {
    id: 'focus',
    name: 'Focus',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/focus-1.webp',
    type: 'adaptogeno',
    typeLabel: 'Adaptógenos',
    benefit: 'Foco y claridad',
    intentions: ['Foco'],
    ingredients: 'Melena de León · Ginkgo · Rhodiola',
    price: 58000,
    description: 'Extractos puros sin cacao para sumar a tu café, mate o smoothie cuando necesitás máxima claridad mental.'
  },
  {
    id: 'nitro',
    name: 'Nitro',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/nitro-1.webp',
    type: 'adaptogeno',
    typeLabel: 'Adaptógenos',
    benefit: 'Energía y rendimiento',
    intentions: ['Energía'],
    ingredients: 'Cordyceps · Maca · Spirulina',
    price: 58000,
    description: 'Pensado para acompañar entrenamientos o jornadas exigentes con vitalidad física sostenida y sin caídas bruscas.'
  },
  {
    id: 'nidra',
    name: 'Nidra',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/nidra-1.webp',
    type: 'adaptogeno',
    typeLabel: 'Adaptógenos',
    benefit: 'Descanso',
    intentions: ['Descanso', 'Calma'],
    ingredients: 'Reishi · Ashwagandha · Tilo',
    price: 58000,
    description: 'Ritual nocturno para desconectar del ritmo del día y preparar el cuerpo para un descanso reparador.'
  },
  {
    id: 'zen',
    name: 'Zen',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/zen-1.webp',
    type: 'adaptogeno',
    typeLabel: 'Adaptógenos',
    benefit: 'Equilibrio y calma',
    intentions: ['Calma'],
    ingredients: 'Ashwagandha · Rhodiola · Reishi',
    price: 62000,
    description: 'Adaptógenos clásicos para atravesar días intensos con mayor estabilidad emocional y menos estrés percibido.'
  },
  {
    id: 'aura',
    name: 'Aura',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/aura-1.webp',
    type: 'adaptogeno',
    typeLabel: 'Adaptógenos',
    benefit: 'Belleza desde adentro',
    intentions: ['Belleza'],
    ingredients: 'Tremella · Spirulina · Shiitake',
    price: 62000,
    description: 'Fórmula rica en polisacáridos y antioxidantes naturales orientada a acompañar la hidratación y luminosidad de la piel.'
  },
  {
    id: 'eros',
    name: 'Eros',
    image: 'https://kaiox-boceto-alejosss.vercel.app/img/eros-1.webp',
    type: 'adaptogeno',
    typeLabel: 'Adaptógenos',
    benefit: 'Vitalidad',
    intentions: ['Vitalidad', 'Energía'],
    ingredients: 'Ginseng · Cordyceps · Maca',
    price: 65000,
    description: 'Sinergia tradicional de raíces y hongos funcionales para potenciar la energía vital y el empuje diario.'
  }
];

const MOMENTS = [
  { num: '01', title: 'Necesitás foco para trabajar o estudiar', suggested: ['cacao-melena', 'focus'] },
  { num: '02', title: 'Querés bajar un cambio', suggested: ['cacao-reishi', 'zen'] },
  { num: '03', title: 'Tu café te deja acelerado', suggested: ['cacao-matcha', 'eros'] },
  { num: '04', title: 'Entrenás o tenés un día pesado', suggested: ['nitro', 'eros'] },
  { num: '05', title: 'Te cuesta cerrar el día', suggested: ['nidra', 'cacao-reishi'] },
  { num: '06', title: 'Querés probar todo en uno', suggested: ['synergy-cacao'] }
];

const FAQS = [
  { q: '¿Cómo se usa?', a: 'Disolvé 1 cucharadita colmada (aprox. 5g) en agua caliente, leche vegetal o animal, o sumalo directamente sobre la yerba del mate.' },
  { q: '¿Cómo son los envíos?', a: 'Despachamos a todo el país dentro de las 24–48 hs hábiles. La entrega demora entre 3 y 5 días hábiles. Llevando 2 o más unidades, el envío es gratis.' },
  { q: '¿Se puede tomar todos los días?', a: 'Sí, los adaptógenos están pensados para el uso diario y constante, donde sus beneficios se perciben de forma más pareja.' },
  { q: '¿Puedo combinar más de un blend en el mismo día?', a: 'Sí. Por ejemplo, podés tomar Cacao Melena o Focus por la mañana y Cacao Reishi o Nidra por la noche.' },
  { q: '¿Por qué cuerpo fructífero y no micelio?', a: 'El cuerpo fructífero concentra la mayor densidad de beta-glucanos y compuestos activos reales, sin relleno de grano o almidón.' },
  { q: '¿Es apto para veganos? ¿Tiene aditivos?', a: '100% plant-based, sin azúcares agregados, sin conservantes artificiales y no testeado en animales.' },
  { q: '¿Tienen efecto psicoactivo?', a: 'No. Son hongos funcionales y plantas adaptógenas legales y seguras, sin ningún efecto psicoactivo.' },
  { q: '¿Puedo consumirlo si estoy embarazada o amamantando?', a: 'Recomendamos consultar previamente con tu médico antes de incorporar suplementos durante el embarazo o la lactancia.' },
  { q: '¿Cómo lo guardo?', a: 'Mantené el envase bien cerrado en un lugar fresco, seco y alejado de la luz solar directa.' },
  { q: '¿Cómo pago?', a: 'Podés abonar por transferencia bancaria con 10% de descuento o con tarjeta en hasta 3 cuotas sin interés.' }
];
