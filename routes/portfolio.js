const express = require('express');
const data = require('../data/portfolioData');

const router = express.Router();
const miembro = slug => data.members.find(member => member.slug === slug);
const ui = data.ui.profile; // textos de las páginas de bio

// Equipo
router.get('/',              (req, res) => res.render('team/home', data));
router.get('/quienes-somos', (req, res) => res.render('team/quienes-somos', data));
router.get('/proyectos',     (req, res) => res.render('team/proyectos', data));

router.get('/contacto', (req, res) => {
  res.render('team/contacto', { ...data, sent: req.query.sent === '1' });
});

router.post('/contacto', (req, res) => {
  console.log('Formulario recibido:', req.body);
  res.redirect('/contacto?sent=1');
});

// Moises
router.get('/miembro/Moises-Pacheco/quien-soy',  (req, res) => res.render('moises/bio_moises',       { member: miembro('Moises-Pacheco'), ui }));
router.get('/miembro/Moises-Pacheco/curriculum', (req, res) => res.render('moises/cv_moises',        { member: miembro('Moises-Pacheco'),pdfUrl: "/docs/cv-moises.pdf" }));
router.get('/miembro/Moises-Pacheco/proyectos',  (req, res) => res.render('moises/proyectos_moises', { member: miembro('Moises-Pacheco') }));

// Aitor
router.get('/miembro/Aitor-Barros/quien-soy',  (req, res) => res.render('aitor/bio_aitor',       { member: miembro('Aitor-Barros'), ui }));
router.get('/miembro/Aitor-Barros/curriculum', (req, res) => res.render('aitor/cv_aitor',        { member: miembro('Aitor-Barros'),pdfUrl: "/docs/cv-aitor.pdf" }));
router.get('/miembro/Aitor-Barros/proyectos',  (req, res) => res.render('aitor/proyectos_aitor', { member: miembro('Aitor-Barros') }));

// Hugo
router.get('/miembro/Hugo-Valdegrama/quien-soy',  (req, res) => res.render('hugo/bio_hugo',       { member: miembro('Hugo-Valdegrama'), ui }));
router.get('/miembro/Hugo-Valdegrama/curriculum', (req, res) => res.render('hugo/cv_hugo',        { member: miembro('Hugo-Valdegrama'),pdfUrl: "/docs/cv-hugo.pdf" }));
router.get('/miembro/Hugo-Valdegrama/proyectos',  (req, res) => res.render('hugo/proyectos_hugo', { member: miembro('Hugo-Valdegrama') }));

// Miguel
router.get('/miembro/Miguel-Bolonio/quien-soy',  (req, res) => res.render('miguel/bio_miguel',       { member: miembro('Miguel-Bolonio'), ui }));
router.get('/miembro/Miguel-Bolonio/curriculum', (req, res) => res.render('miguel/cv_miguel',        { member: miembro('Miguel-Bolonio'),pdfUrl: "/docs/cv-bolonio.pdf" }));
router.get('/miembro/Miguel-Bolonio/proyectos',  (req, res) => res.render('miguel/proyectos_miguel', { member: miembro('Miguel-Bolonio') }));

module.exports = router;
