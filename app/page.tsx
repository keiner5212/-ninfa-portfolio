"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Linkedin, Download, User, Briefcase, GraduationCap, Languages, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <motion.div className="max-w-6xl mx-auto" initial="initial" animate="animate" variants={staggerContainer}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp} className="text-center lg:text-left">
              <motion.h1
                className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-6"
                variants={fadeInUp}
              >
                Ninfa Marieth
                <br />
                Perez Carrascal
              </motion.h1>
              <motion.p className="text-xl text-gray-600 mb-8 leading-relaxed" variants={fadeInUp}>
                Administradora de Empresas
              </motion.p>
              <motion.p className="text-lg text-gray-700 mb-8 max-w-2xl" variants={fadeInUp}>
                Profesional destacada por mi responsabilidad y disciplina. Me caracterizo por una excelente disposición
                hacia el trabajo, creatividad y flexibilidad en los procesos de aprendizaje.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4 justify-center lg:justify-start" variants={fadeInUp}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  <Link href="mailto:ninfamarieth@gmail.com">Contactar</Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Download className="mr-2 h-4 w-4" />
                  <Link href="/CV.pdf" target="_blank" download>
                    Descargar CV
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div className="flex justify-center" variants={scaleIn}>
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-rose-400 to-purple-500 rounded-full blur-2xl opacity-30"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
                <Image
                  src="/profile.jpg"
                  alt="Ninfa Marieth Perez Carrascal"
                  width={400}
                  height={400}
                  className="relative rounded-full border-4 border-white shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-white/50">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Sobre Mí</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-purple-600 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Responsabilidad</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">
                    Destacada por mi disciplina y responsabilidad en todas las actividades que realizo.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Creatividad</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">
                    Excelente disposición hacia el trabajo con creatividad y flexibilidad en el aprendizaje.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Relaciones</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">
                    Notable habilidad para establecer relaciones interpersonales sólidas y resolver problemas.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-4">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Experiencia Profesional</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-purple-600 mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-8">
            <motion.div variants={fadeInUp}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-gray-900">Coordinadora Administrativa</CardTitle>
                      <CardDescription className="text-lg font-medium text-rose-600">
                        Centro de Odontología Integral C.O.I - Ciénaga, Magdalena
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-gradient-to-r from-rose-100 to-purple-100 text-rose-700">
                      2025
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Coordinación administrativa integral del centro odontológico, gestión de procesos y supervisión
                    operativa.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-gray-900">Supervisora de Punto de Venta</CardTitle>
                      <CardDescription className="text-lg font-medium text-rose-600">VAPECO</CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-gradient-to-r from-rose-100 to-purple-100 text-rose-700">
                      2023
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Atención al cliente, gestión de inventario, manejo de caja y tareas administrativas.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-gray-900">Recepcionista / Asistente Administrativo</CardTitle>
                      <CardDescription className="text-lg font-medium text-rose-600">
                        Centro Comercial Buenavista
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-gradient-to-r from-rose-100 to-purple-100 text-rose-700">
                      2022
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Atención al personal interno y externo, control de correspondencia, apoyo en mantenimiento y área de
                    compras con cotizaciones y órdenes de compra.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-gray-900">Crew</CardTitle>
                      <CardDescription className="text-lg font-medium text-rose-600">
                        Arcos Dorados Colombia S.A.S
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-gradient-to-r from-rose-100 to-purple-100 text-rose-700">
                      2022
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Atención al cliente, preparación de alimentos, inventario, cajera, limpieza y mantenimiento, apoyo
                    en logística.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section className="py-20 px-4 bg-white/50">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Educación</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-purple-600 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-center">Profesional en Administración</CardTitle>
                  <CardDescription className="text-center text-rose-600 font-medium">
                    Universidad del Magdalena
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Badge variant="outline" className="border-rose-200 text-rose-700">
                    2024
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-center">Diplomado en Gestión del Capital Humano</CardTitle>
                  <CardDescription className="text-center text-purple-600 font-medium">
                    Universidad del Magdalena
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Badge variant="outline" className="border-purple-200 text-purple-700">
                    2024
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-center">Curso de Excel Avanzado</CardTitle>
                  <CardDescription className="text-center text-pink-600 font-medium">
                    Universidad Nacional Agraria (México)
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Badge variant="outline" className="border-pink-200 text-pink-700">
                    2024
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-center">Bachiller Técnico en Informática</CardTitle>
                  <CardDescription className="text-center text-rose-600 font-medium">
                    Institución Educativa Distrital Madre Laura
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Badge variant="outline" className="border-rose-200 text-rose-700">
                    2017
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Skills & Languages */}
      <section className="py-20 px-4">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Habilidades e Idiomas</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-purple-600 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div variants={fadeInUp}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Languages className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle>Idiomas</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Español</span>
                    <Badge className="bg-green-100 text-green-800">Nativo</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Inglés</span>
                    <Badge className="bg-blue-100 text-blue-800">Intermedio</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle>Habilidades Clave</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-rose-200 text-rose-700">
                      Administración
                    </Badge>
                    <Badge variant="outline" className="border-purple-200 text-purple-700">
                      Atención al Cliente
                    </Badge>
                    <Badge variant="outline" className="border-pink-200 text-pink-700">
                      Gestión de Inventario
                    </Badge>
                    <Badge variant="outline" className="border-rose-200 text-rose-700">
                      Excel Avanzado
                    </Badge>
                    <Badge variant="outline" className="border-purple-200 text-purple-700">
                      Liderazgo
                    </Badge>
                    <Badge variant="outline" className="border-pink-200 text-pink-700">
                      Resolución de Problemas
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-rose-500 to-purple-600">
        <motion.div
          className="max-w-6xl mx-auto text-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8">¡Trabajemos Juntos!</h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Estoy disponible para nuevas oportunidades y proyectos emocionantes.
            </p>
          </motion.div>

          <motion.div className="grid md:grid-cols-3 gap-8 mb-12" variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Teléfono</h3>
              <p className="text-white/90">(310) 649-2383</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Email</h3>
              <p className="text-white/90">ninfamarieth@gmail.com</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Ubicación</h3>
              <p className="text-white/90">Santa Marta, Magdalena</p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex justify-center gap-4">
            <Button size="lg" variant="secondary" className="bg-white text-rose-600 hover:bg-white/90">
              <Mail className="mr-2 h-4 w-4" />
              <Link href="mailto:ninfamarieth@gmail.com">Enviar Email</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-rose-600 bg-transparent"
              asChild
            >
              <Link href="https://www.linkedin.com/in/ninfa-marieth-perez-carrascal-105668345/" target="_blank">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-center">
        <motion.p
          className="text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          © 2025 Ninfa Marieth Perez Carrascal.
        </motion.p>
      </footer>
    </div>
  )
}
