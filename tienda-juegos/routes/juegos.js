const express = require('express')
const router = express.Router()
const Juego = require('../models/juego')

router.get('/', async (req, res) => {
  const arrayJuegos = await Juego.find().sort({ titulo: 1 })
  res.render('juegos', { titulo: 'Juegos', arrayJuegos })
})

router.get('/baratos', async (req, res) => {
  const arrayJuegos = await Juego.find({ precio: { $lt: 30 } }).sort({ precio: 1 })
  res.render('juegos', { titulo: 'Juegos de menos de 30 €', arrayJuegos })
})

router.get('/crear', (req, res) => {
  res.render('crear', { titulo: 'Nuevo juego', error: null, datos: {} })
})

router.get('/:id', async (req, res) => {
 try {
 const juego = await Juego.findById(req.params.id)
 if (!juego) throw new Error('No existe')
 res.render('detalle', {
 titulo: juego.titulo, juego, error: false
 })
 } catch (error) {
 res.render('detalle', {
 titulo: 'Error', error: true,
 mensaje: 'Juego no encontrado'
 })
 }
})

router.delete('/:id', async (req, res) => {
 try {
 const borrado = await Juego.findByIdAndDelete(req.params.id)
 if (!borrado) {
 return res.json({ estado: false, mensaje: 'No existe' })
 }
 res.json({ estado: true, mensaje: 'Juego eliminado' })
 } catch (error) {
 res.json({ estado: false, mensaje: 'No se pudo eliminar' })
 }
})

router.put('/:id', async (req, res) => {
 try {
 await Juego.findByIdAndUpdate(req.params.id, req.body,
 { runValidators: true })
 res.json({ estado: true, mensaje: 'Juego editado' })
 } catch (error) {
 res.json({ estado: false, mensaje: 'No se pudo editar' })
 }
})




router.post('/', async (req, res) => {
  try {
    await Juego.create(req.body)
    res.redirect('/juegos')
  } catch (err) {
    res.render('crear', {
      titulo: 'Nuevo juego',
      error: 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios',
      datos: req.body
    })
  }
})

module.exports = router