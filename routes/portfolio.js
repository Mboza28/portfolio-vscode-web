const express = require('express');
const router = express.Router();
const data = require('../data/portfolioData');

function buildContext(req, options) {
  // Si pulsaste una carpeta (?open=slug), la abre; si estás dentro de un miembro, la mantiene abierta
  let openFolder = req.query.open || (options.extraData?.member?.slug) || null;
  if (openFolder === 'none') openFolder = null;

  return {
    team: data.team,
    members: data.members,
    currentPath: req.path,
    openFolder,
    activeFile: options.activeFile,
    fileName: options.fileName,
    breadcrumb: options.breadcrumb,
    language: options.language || 'HTML',
    ...options.extraData
  };
}

// 1. home
router.get('/', (req, res) => {
  res.render('team/home', buildContext(req, {
    activeFile: 'home',
    fileName: 'home',
    breadcrumb: `${data.team.name} > home`,
    language: 'HTML'
  }));
});

// 2. Quienes Somos
router.get('/quienes-somos', (req, res) => {
  res.render('team/quienes-somos', buildContext(req, {
    activeFile: 'quienes-somos',
    fileName: 'Quienes Somos',
    breadcrumb: `${data.team.name} > Quienes Somos`,
    language: 'Markdown'
  }));
});

// 3. Proyectos conjuntos
router.get('/proyectos', (req, res) => {
  res.render('team/proyectos', buildContext(req, {
    activeFile: 'proyectos',
    fileName: 'Proyectos',
    breadcrumb: `${data.team.name} > Proyectos`,
    language: 'JSON'
  }));
});

// 4. Contacto
router.get('/contacto', (req, res) => {
  res.render('team/contacto', buildContext(req, {
    activeFile: 'contacto',
    fileName: 'Contacto',
    breadcrumb: `${data.team.name} > Contacto`,
    language: 'Properties',
    extraData: { sent: req.query.sent === '1' }
  }));
});

router.post('/contacto', (req, res) => {
  console.log('Formulario recibido:', req.body);
  res.redirect('/contacto?sent=1');
});

// 5. Vistas individuales de cada miembro
router.get('/miembro/:slug/:seccion', (req, res) => {
  const { slug, seccion } = req.params;
  const member = data.members.find(m => m.slug === slug);

  if (!member) return res.status(404).redirect('/');

  const secciones = {
    'quien-soy': { vista: 'member/quien-soy', fileName: 'quien-soy.md', lang: 'Markdown' },
    'curriculum': { vista: 'member/curriculum', fileName: 'curriculum.pdf', lang: 'PDF' },
    'proyectos': { vista: 'member/proyectos', fileName: 'proyectos.js', lang: 'JavaScript' }
  };

  const seleccionada = secciones[seccion];
  if (!seleccionada) return res.status(404).redirect('/');

  res.render(seleccionada.vista, buildContext(req, {
    activeFile: `${slug}-${seccion}`,
    fileName: seleccionada.fileName,
    breadcrumb: `${data.team.name} > ${member.folderName} > ${seleccionada.fileName}`,
    language: seleccionada.lang,
    extraData: { member }
  }));
});

module.exports = router;