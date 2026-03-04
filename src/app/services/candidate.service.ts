import { Injectable } from '@angular/core';
import { CandidateDetail } from '../models/election.model';

@Injectable({ providedIn: 'root' })
export class CandidateService {

  private candidates: CandidateDetail[] = [
    {
      id: 1,
      name: 'Carlos Mendoza',
      fullName: 'Carlos Andrés Mendoza Ríos',
      party: 'Alianza Popular',
      partyColor: '#D40000',
      pollPercentage: 34,
      color: '#D40000',
      avatar: 'CM',
      age: 52,
      birthplace: 'Lima, Lima',
      profession: 'Economista y político',
      education: 'Economía — PUCP · MBA — Universidad de Chicago',
      slogan: 'Un Perú que trabaja, un Perú que crece.',
      bio: 'Carlos Mendoza ha dedicado más de 25 años al servicio público. Ex Ministro de Economía (2012–2016), fue el arquitecto del plan de reactivación post-crisis que redujo el desempleo en 4 puntos porcentuales. Su experiencia en gestión macroeconómica y su red de alianzas regionales lo posicionan como el favorito en las encuestas.',
      pollTrend: [28, 29, 31, 30, 33, 34],
      pollMonths: ['Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb'],
      viceCandidate: 'Dra. Patricia Solis Vera',
      proposals: [
        {
          category: 'Economía',
          categoryIcon: 'chart',
          title: 'Plan de Reactivación Productiva 2027',
          description: 'Reducción del IGV del 18% al 15% para MYPES, creación de 500,000 empleos formales en 3 años mediante inversión pública dirigida a infraestructura vial y energética.',
          priority: 'alta',
        },
        {
          category: 'Seguridad',
          categoryIcon: 'shield',
          title: 'Ley de Seguridad Integral',
          description: 'Reforma de la Policía Nacional, aumento del 30% en efectivos, implementación de cámaras de vigilancia en las 50 ciudades más pobladas y creación de fiscalías especializadas.',
          priority: 'alta',
        },
        {
          category: 'Educación',
          categoryIcon: 'book',
          title: 'Beca Digital Universal',
          description: 'Acceso a internet y dispositivos para los 3 millones de estudiantes de secundaria en zonas rurales. Alianza con operadores privados para reducir la brecha digital.',
          priority: 'media',
        },
        {
          category: 'Salud',
          categoryIcon: 'heart',
          title: 'Red de Hospitales Regionales',
          description: 'Construcción de 12 nuevos hospitales de nivel III en regiones sin cobertura hospitalaria, con inversión de S/. 4,200 millones en 5 años.',
          priority: 'alta',
        },
      ],
      timeline: [
        { year: '1998', event: 'Inicio en el Ministerio de Economía', role: 'Asesor Económico Junior' },
        { year: '2004', event: 'Director de Política Fiscal', role: 'MEF' },
        { year: '2011', event: 'Congresista de la República', role: 'Comisión de Economía' },
        { year: '2012', event: 'Ministro de Economía y Finanzas', role: 'Gobierno Central' },
        { year: '2018', event: 'Fundación de Alianza Popular', role: 'Presidente del partido' },
        { year: '2026', event: 'Candidato Presidencial', role: 'Alianza Popular' },
      ],
      socialLinks: [
        { platform: 'twitter', url: '#', label: '@CarlosMendozaPe' },
        { platform: 'facebook', url: '#', label: 'CarlosMendozaOficial' },
        { platform: 'web', url: '#', label: 'carlosmendoza.pe' },
      ],
      strengths: ['Experiencia económica probada', 'Mayor intención de voto', 'Red de alianzas regionales', 'Perfil técnico reconocido'],
      controversies: ['Cuestionado por contratos del Estado en 2015', 'Críticas por austeridad fiscal en pandemia'],
    },
    {
      id: 2,
      name: 'Lucía Torres',
      fullName: 'Lucía Fernanda Torres Aguilar',
      party: 'Frente Democrático',
      partyColor: '#F5A623',
      pollPercentage: 27,
      color: '#F5A623',
      avatar: 'LT',
      age: 47,
      birthplace: 'Arequipa, Arequipa',
      profession: 'Abogada constitucionalista',
      education: 'Derecho — UNSA · Maestría en DDHH — Universidad de Salamanca',
      slogan: 'Justicia real para todas las regiones.',
      bio: 'Ex defensora del pueblo, Lucía Torres es reconocida por su lucha contra la corrupción y por la defensa de comunidades indígenas afectadas por actividades extractivas. Primera candidata presidencial de Arequipa en llegar al segundo lugar en encuestas nacionales, representa una apuesta por la descentralización real del poder.',
      pollTrend: [22, 23, 24, 25, 26, 27],
      pollMonths: ['Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb'],
      viceCandidate: 'Ing. Roberto Huanca Mamani',
      proposals: [
        {
          category: 'Justicia',
          categoryIcon: 'shield',
          title: 'Reforma Anticorrupción Total',
          description: 'Creación de Fiscalías Anticorrupción independientes en todas las regiones, blindaje constitucional del sistema de justicia y fin de la inmunidad parlamentaria.',
          priority: 'alta',
        },
        {
          category: 'Descentralización',
          categoryIcon: 'chart',
          title: 'Canon para las Regiones',
          description: 'Incremento del canon minero y gasífero del 50% al 70% para los gobiernos regionales, con mecanismos de transparencia y veeduría ciudadana obligatoria.',
          priority: 'alta',
        },
        {
          category: 'Educación',
          categoryIcon: 'book',
          title: 'Escuelas Interculturales Bilingües',
          description: 'Expansión del modelo EIB a todas las comunidades con lengua originaria, con docentes certificados en quechua, aymara y 10 lenguas amazónicas.',
          priority: 'media',
        },
        {
          category: 'Salud',
          categoryIcon: 'heart',
          title: 'Seguro Universal Efectivo',
          description: 'Transformación del SIS en un seguro universal real con cobertura de medicamentos oncológicos, diálisis y cirugías de alta complejidad sin copago.',
          priority: 'alta',
        },
      ],
      timeline: [
        { year: '2001', event: 'Abogada del Ministerio de Justicia', role: 'Defensa Pública' },
        { year: '2008', event: 'Directora Regional de Justicia — Arequipa', role: 'Gobierno Regional' },
        { year: '2013', event: 'Defensora Adjunta del Pueblo', role: 'Defensoría del Pueblo' },
        { year: '2017', event: 'Defensora del Pueblo', role: 'Institución Autónoma' },
        { year: '2021', event: 'Fundación del Frente Democrático', role: 'Secretaria General' },
        { year: '2026', event: 'Candidata Presidencial', role: 'Frente Democrático' },
      ],
      socialLinks: [
        { platform: 'twitter', url: '#', label: '@LuciaTorresPe' },
        { platform: 'instagram', url: '#', label: '@luciatorresficial' },
        { platform: 'web', url: '#', label: 'luciatorres.pe' },
      ],
      strengths: ['Alta credibilidad ética', 'Fuerte en regiones del sur', 'Perfil técnico en derechos'],
      controversies: ['Acusada de filiación con grupos radicales (desmentido)', 'Financiamiento del partido bajo escrutinio'],
    },
    {
      id: 3,
      name: 'Rodrigo Vega',
      fullName: 'Rodrigo Alonso Vega Castilla',
      party: 'Partido del Pueblo',
      partyColor: '#4A9EFF',
      pollPercentage: 18,
      color: '#4A9EFF',
      avatar: 'RV',
      age: 44,
      birthplace: 'Trujillo, La Libertad',
      profession: 'Ingeniero civil y empresario',
      education: 'Ingeniería Civil — UNI · MBA — ESAN',
      slogan: 'Construyamos el Perú que merecemos.',
      bio: 'Rodrigo Vega construyó una empresa de infraestructura que emplea a más de 8,000 peruanos. Ex alcalde de Trujillo (2018–2022), transformó la segunda ciudad del país con proyectos de movilidad urbana y saneamiento. Su discurso pragmático y anti-establishment captura el voto joven y emprendedor del norte del país.',
      pollTrend: [14, 15, 16, 17, 17, 18],
      pollMonths: ['Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb'],
      viceCandidate: 'Dra. Carmen Lozano Pérez',
      proposals: [
        {
          category: 'Infraestructura',
          categoryIcon: 'chart',
          title: 'Plan Nacional de Infraestructura 2030',
          description: 'Inversión de S/. 25,000 millones en carreteras, puertos y aeropuertos regionales mediante asociaciones público-privadas con garantía estatal.',
          priority: 'alta',
        },
        {
          category: 'Seguridad',
          categoryIcon: 'shield',
          title: 'Tecnología contra el Crimen',
          description: 'Sistema de vigilancia inteligente con IA en las 20 ciudades más violentas, centros de comando unificados y drones de patrullaje en zonas críticas.',
          priority: 'alta',
        },
        {
          category: 'Economía',
          categoryIcon: 'chart',
          title: 'Ventanilla Única Empresarial',
          description: 'Formalización de MYPES en 24 horas mediante plataforma digital. Eliminación de 60% de trámites burocráticos para nuevos emprendimientos.',
          priority: 'media',
        },
        {
          category: 'Educación',
          categoryIcon: 'book',
          title: 'Colegios de Alto Rendimiento Regionales',
          description: 'Expansión de los COAR a todas las regiones: de 25 a 50 colegios, con internado gratuito para estudiantes de familias de bajos ingresos.',
          priority: 'media',
        },
      ],
      timeline: [
        { year: '2003', event: 'Fundación de VegaConstruye S.A.C.', role: 'CEO y fundador' },
        { year: '2011', event: 'Presidente de la Cámara de Comercio de La Libertad', role: 'Gremio empresarial' },
        { year: '2018', event: 'Alcalde de Trujillo', role: 'Municipalidad Provincial' },
        { year: '2022', event: 'Fundación del Partido del Pueblo', role: 'Presidente' },
        { year: '2026', event: 'Candidato Presidencial', role: 'Partido del Pueblo' },
      ],
      socialLinks: [
        { platform: 'twitter', url: '#', label: '@RodrigoVegaPe' },
        { platform: 'facebook', url: '#', label: 'VegaPresidente' },
        { platform: 'web', url: '#', label: 'rodrigovega.pe' },
      ],
      strengths: ['Gestión demostrada en Trujillo', 'Perfil empresarial atractivo', 'Fuerte en el norte del país'],
      controversies: ['Investigado por licitaciones municipales (archivado)', 'Vínculos con contratistas cuestionados'],
    },
    {
      id: 4,
      name: 'Sandra Quispe',
      fullName: 'Sandra Milagros Quispe Condori',
      party: 'Unión Regional',
      partyColor: '#22C55E',
      pollPercentage: 12,
      color: '#22C55E',
      avatar: 'SQ',
      age: 39,
      birthplace: 'Puno, Puno',
      profession: 'Socióloga y dirigente social',
      education: 'Sociología — UNAP · Doctorado en Ciencias Políticas — FLACSO México',
      slogan: 'El sur existe, el sur decide.',
      bio: 'Sandra Quispe emergió de los movimientos sociales del altiplano puneño. Primera candidata presidencial de origen aymara en alcanzar relevancia nacional, lidera la propuesta de refundación del Estado con una nueva Constitución y la garantía de derechos colectivos para los pueblos originarios.',
      pollTrend: [8, 9, 10, 11, 11, 12],
      pollMonths: ['Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb'],
      viceCandidate: 'Prof. Wilmer Ccopa Apaza',
      proposals: [
        {
          category: 'Reforma del Estado',
          categoryIcon: 'shield',
          title: 'Asamblea Constituyente Democrática',
          description: 'Convocatoria a asamblea constituyente con representación paritaria de pueblos indígenas, organizaciones sociales y sociedad civil para redactar una nueva Constitución.',
          priority: 'alta',
        },
        {
          category: 'Economía',
          categoryIcon: 'chart',
          title: 'Soberanía sobre Recursos Naturales',
          description: 'Renegociación de contratos mineros y gasíferos para incrementar la participación del Estado en las utilidades del 30% al 55%, con consulta previa vinculante.',
          priority: 'alta',
        },
        {
          category: 'Salud',
          categoryIcon: 'heart',
          title: 'Medicina Intercultural Integrada',
          description: 'Integración de la medicina tradicional andina y amazónica al sistema de salud público, con postas de salud intercultural en las 1,200 comunidades más alejadas.',
          priority: 'media',
        },
        {
          category: 'Educación',
          categoryIcon: 'book',
          title: 'Universidad en Cada Región',
          description: 'Creación de 5 nuevas universidades públicas en regiones sin oferta universitaria pública y gratuidad total en todas las universidades nacionales.',
          priority: 'alta',
        },
      ],
      timeline: [
        { year: '2007', event: 'Dirigente de la FDCP — Puno', role: 'Federación Departamental' },
        { year: '2012', event: 'Consejera Regional de Puno', role: 'Gobierno Regional' },
        { year: '2017', event: 'Congresista de la República', role: 'Comisión de Pueblos Andinos' },
        { year: '2020', event: 'Fundación de Unión Regional', role: 'Secretaria Nacional' },
        { year: '2026', event: 'Candidata Presidencial', role: 'Unión Regional' },
      ],
      socialLinks: [
        { platform: 'twitter', url: '#', label: '@SandraQuispePe' },
        { platform: 'facebook', url: '#', label: 'SandraQuispeOficial' },
        { platform: 'web', url: '#', label: 'sandraquispe.pe' },
      ],
      strengths: ['Movilización social masiva', 'Representación histórica indígena', 'Fuerte en sur andino'],
      controversies: ['Cuestionada por vínculos con movimientos radicales', 'Propuestas económicas calificadas de inviables'],
    },
    {
      id: 5,
      name: 'Miguel Paredes',
      fullName: 'Miguel Ángel Paredes Salaverry',
      party: 'Cambio Nacional',
      partyColor: '#A78BFA',
      pollPercentage: 9,
      color: '#A78BFA',
      avatar: 'MP',
      age: 58,
      birthplace: 'Piura, Piura',
      profession: 'Médico cirujano y político',
      education: 'Medicina — UPCH · Especialización en Salud Pública — OPS/OMS',
      slogan: 'Experiencia al servicio del Perú.',
      bio: 'Miguel Paredes ha sido ministro de Salud en dos gobiernos distintos, logrando ampliar la cobertura del SIS de 6 a 14 millones de beneficiarios. Con tres décadas en la política peruana, representa la continuidad institucional y la reforma gradual frente a propuestas más radicales.',
      pollTrend: [11, 10, 10, 9, 9, 9],
      pollMonths: ['Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb'],
      viceCandidate: 'Eco. Fabiola Ruiz Angulo',
      proposals: [
        {
          category: 'Salud',
          categoryIcon: 'heart',
          title: 'SIS Universal 2030',
          description: 'Extensión del Seguro Integral de Salud a los 33 millones de peruanos, con eliminación de listas de espera críticas mediante telemedicina y brigadas móviles.',
          priority: 'alta',
        },
        {
          category: 'Economía',
          categoryIcon: 'chart',
          title: 'Estabilidad Macroeconómica',
          description: 'Mantenimiento del marco de responsabilidad fiscal, regla del techo de deuda pública al 35% del PBI y continuidad de la política monetaria independiente.',
          priority: 'media',
        },
        {
          category: 'Seguridad',
          categoryIcon: 'shield',
          title: 'Plan Integral Antinarcóticos',
          description: 'Fortalecimiento del DEVIDA, erradicación de 15,000 hectáreas de hoja de coca ilegal en 3 años y acuerdos de cooperación internacional con EE.UU. y la UE.',
          priority: 'alta',
        },
        {
          category: 'Educación',
          categoryIcon: 'book',
          title: 'Meritocracia Docente',
          description: 'Reforma de la carrera magisterial basada en evaluaciones de desempeño, bonos salariales por resultados y jubilación anticipada para docentes con 35 años de servicio.',
          priority: 'media',
        },
      ],
      timeline: [
        { year: '1993', event: 'Médico en Hospital Regional — Piura', role: 'Cirujano' },
        { year: '2001', event: 'Director de la DIRESA Piura', role: 'Ministerio de Salud' },
        { year: '2006', event: 'Viceministro de Salud Pública', role: 'MINSA' },
        { year: '2011', event: 'Ministro de Salud', role: '1er período' },
        { year: '2019', event: 'Ministro de Salud', role: '2do período' },
        { year: '2022', event: 'Fundación de Cambio Nacional', role: 'Presidente' },
        { year: '2026', event: 'Candidato Presidencial', role: 'Cambio Nacional' },
      ],
      socialLinks: [
        { platform: 'twitter', url: '#', label: '@MiguelParedesPe' },
        { platform: 'facebook', url: '#', label: 'ParedesPresidente2026' },
        { platform: 'web', url: '#', label: 'miguelparedes.pe' },
      ],
      strengths: ['Experiencia ministerial probada', 'Perfil técnico en salud', 'Estabilidad institucional'],
      controversies: ['Cuestionado por gastos en pandemia', 'Acusaciones de favoritismo en compras del Estado (en investigación)'],
    },
  ];

  getAll(): CandidateDetail[] {
    return this.candidates;
  }

  getById(id: number): CandidateDetail | undefined {
    return this.candidates.find(c => c.id === id);
  }

  getBySlug(slug: string): CandidateDetail | undefined {
    return this.candidates.find(c => this.toSlug(c.name) === slug);
  }

  toSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-');
  }
}
