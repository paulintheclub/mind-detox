"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Menu, X, Brain, Heart, Moon, Leaf, Zap, CheckCircle, Star, Gift, Timer } from "lucide-react"
import Image from "next/image"
import { HorizontalProgress } from "@/components/horizontal-progress"
import { GrowthChart } from "@/components/growth-chart"
import { Sparkles } from 'lucide-react';

export default function MindDetoxLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  })

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-blue-50 to-emerald-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-stone-200/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-stone-800">Mind Detox</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-stone-600 hover:text-stone-800 transition-colors"
            >
              O nás
            </button>
            <button
              onClick={() => scrollToSection("program")}
              className="text-stone-600 hover:text-stone-800 transition-colors"
            >
              Program
            </button>
            <button
              onClick={() => scrollToSection("results")}
              className="text-stone-600 hover:text-stone-800 transition-colors"
            >
              Výsledky
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-stone-600 hover:text-stone-800 transition-colors"
            >
              Recenzie
            </button>
          </div>

          <Button
            onClick={() => scrollToSection("cta")}
            className="hidden md:inline-flex bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            Začnite ešte dnes
          </Button>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-stone-600">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-200">
            <div className="px-4 py-2 space-y-2">
              <button onClick={() => scrollToSection("about")} className="block w-full text-left py-2 text-stone-600">
                O nás
              </button>
              <button onClick={() => scrollToSection("program")} className="block w-full text-left py-2 text-stone-600">
                Program
              </button>
              <button onClick={() => scrollToSection("results")} className="block w-full text-left py-2 text-stone-600">
                Výsledky
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="block w-full text-left py-2 text-stone-600"
              >
                Recenzie
              </button>
              <Button
                onClick={() => scrollToSection("cta")}
                className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                Začnite ešte dnes
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                  <Sparkles/> Transformujte svoju myseľ za 14 dní
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-stone-800 leading-tight">
                  Nájdite vnútorný pokoj len za <span className="text-emerald-600">14 dní</span>
                </h1>
                <p className="text-xl text-stone-600 leading-relaxed">
                  Vedený program na vyčistenie mysle, zníženie stresu a budovanie trvalého pokoja prostredníctvom osvedčených techník všímavosti.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => scrollToSection("cta")}
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 text-lg"
                >
                  Začnite svoj Mind Detox
                </Button>
                <Button
                  onClick={() => scrollToSection("about")}
                  variant="outline"
                  size="lg"
                  className="border-stone-300 text-stone-700 hover:bg-stone-50 px-8 py-4 text-lg"
                >
                  Zistite viac
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-stone-500">
                <div className="flex items-center space-x-1">
                  <CheckCircle size={16} className="text-emerald-500" />
                  <span>Nevyžadujú sa žiadne skúsenosti</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle size={16} className="text-emerald-500" />
                  <span>14-dňová záruka</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/hero-section-image.jpg"
                alt="Pokojná meditačná scéna"
                width={500}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-stone-700">2 847 ľudí začalo dnes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Mind Detox Section */}
      <section id="about" className="py-16 px-4 bg-white/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Čo je Mind Detox?</h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Mind Detox je vedecky podložený 14-dňový program, ktorý kombinuje starodávne praktiky všímavosti s modernými technikami na znižovanie stresu, aby vám pomohol dosiahnuť trvalú duševnú jasnosť a emocionálnu rovnováhu.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-8 text-center">
                <Brain className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-800 mb-2">Vyčistite si myseľ</h3>
                <p className="text-stone-600">
                  Odstráňte duševný neporiadok a zlepšite sústredenie pomocou vedených meditačných techník.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-rose-50 to-rose-100">
              <CardContent className="p-8 text-center">
                <Heart className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-800 mb-2">Emocionálna rovnováha</h3>
                <p className="text-stone-600">Vyviňte si zdravé mechanizmy zvládania a emocionálnu odolnosť.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-indigo-50 to-indigo-100">
              <CardContent className="p-8 text-center">
                <Moon className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-800 mb-2">Lepší spánok</h3>
                <p className="text-stone-600">Naučte sa večerné rituály, ktoré podporujú hlboký a regeneračný spánok.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-emerald-50 to-emerald-100">
              <CardContent className="p-8 text-center">
                <Leaf className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-800 mb-2">Mentálna energia</h3>
                <p className="text-stone-600">Zvýšte svoju dennú hladinu energie prostredníctvom vedomých dychových cvičení.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section id="program" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Vaša 14-dňová cesta</h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Starostlivo štruktúrovaný program, ktorý postupne buduje vašu prax všímavosti a zručnosti na znižovanie stresu.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
                    1
                  </div>
                  <h3 className="text-xl font-semibold text-stone-800">Týždeň 1</h3>
                </div>
                <h4 className="text-lg font-medium text-stone-700 mb-3">Ranné rituály a dýchanie</h4>
                <ul className="space-y-2 text-stone-600">
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Denné 5-minútové dychové cvičenia
                  </li>
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Všímavé ranné rutiny
                  </li>
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Techniky uvedomovania si stresu
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
                    2
                  </div>
                  <h3 className="text-xl font-semibold text-stone-800">Týždeň 2</h3>
                </div>
                <h4 className="text-lg font-medium text-stone-700 mb-3">Meditácia a večerný pokoj</h4>
                <ul className="space-y-2 text-stone-600">
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Vedené meditačné sedenia
                  </li>
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Večerné relaxačné rituály
                  </li>
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Techniky optimalizácie spánku
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 md:col-span-2 lg:col-span-1">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Gift className="w-10 h-10 text-amber-500 mr-4" />
                  <h3 className="text-xl font-semibold text-stone-800">Bonus</h3>
                </div>
                <h4 className="text-lg font-medium text-stone-700 mb-3">Víkend digitálneho detoxu</h4>
                <ul className="space-y-2 text-stone-600">
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Sprievodca aktivitami bez obrazovky
                  </li>
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Cvičenia na spojenie s prírodou
                  </li>
                  <li className="flex items-center">
                    <CheckCircle size={16} className="text-emerald-500 mr-2" />
                    Návrhy na vedomé koníčky
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-16 px-4 bg-gradient-to-r from-emerald-50 to-blue-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Výsledky, ktoré si všimnete</h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Skutočné zlepšenia podložené vedou. Pozrite sa, ako Mind Detox transformuje vašu každodennú skúsenosť.
            </p>
          </div>

          {/* Main Charts Grid */}
          <div className="grid lg:grid-cols-1 gap-8 mb-12 ">
            {/* Growth Chart */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm ">
              <CardContent className="p-2 lg:p-8">
                <GrowthChart />
              </CardContent>
            </Card>
          </div>

          {/* Progress Bars Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <HorizontalProgress
                  percentage={87}
                  label="Lepšia kvalita spánku"
                  description="Zaspávajte rýchlejšie a zobúdzajte sa svieži"
                  color="blue"
                />
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <HorizontalProgress
                  percentage={92}
                  label="Znížená úzkosť"
                  description="Cíťte sa pokojnejšie počas celého dňa"
                  color="emerald"
                />
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <HorizontalProgress
                  percentage={89}
                  label="Zlepšené sústredenie"
                  description="Lepšia koncentrácia a mentálna jasnosť"
                  color="amber"
                />
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <HorizontalProgress
                  percentage={85}
                  label="Zvýšená energia"
                  description="Viac vitality a motivácie denne"
                  color="rose"
                />
              </CardContent>
            </Card>
          </div>

          {/* Key Benefits Icons */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-stone-800 mb-1">Mentálna jasnosť</h4>
              <p className="text-sm text-stone-600">Jasné myslenie a lepšie rozhodovanie</p>
            </div>

            <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-emerald-600" />
              </div>
              <h4 className="font-semibold text-stone-800 mb-1">Emocionálna rovnováha</h4>
              <p className="text-sm text-stone-600">Stabilná nálada a emocionálna odolnosť</p>
            </div>

            <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-3">
                <Moon className="w-6 h-6 text-indigo-600" />
              </div>
              <h4 className="font-semibold text-stone-800 mb-1">Pokojný spánok</h4>
              <p className="text-sm text-stone-600">Hlboký, regeneračný spánok každú noc</p>
            </div>

            <div className="text-center p-6 bg-white/60 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-amber-600" />
              </div>
              <h4 className="font-semibold text-stone-800 mb-1">Denná energia</h4>
              <p className="text-sm text-stone-600">Udržateľná vitalita počas celého dňa</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Čo hovorí naša komunita</h2>
            <p className="text-xl text-stone-600">
              Skutočné príbehy od ľudí, ktorí zmenili svoje životy s Mind Detox
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 mb-6 italic">
                  "Mind Detox úplne zmenil spôsob, akým zvládam stres. Lepšie spím, cítim sa sústredenejšia a skutočne si užívam rána!"
                </p>
                <div className="flex items-center">
                  <Image
                    src="/petra.jpeg"
                    alt="Sarah M."
                    width={50}
                    height={50}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-stone-800">Petra N.</div>
                    <div className="text-sm text-stone-500">Bratislava, SK</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 mb-6 italic">
                  "Ako zaneprázdnený manažér som bol skeptický voči meditácii. Ale tento program to urobil takým jednoduchým a efektívnym. Zmena hry!"
                </p>
                <div className="flex items-center">
                  <Image
                    src="/marek.jpeg"
                    alt="Michael R."
                    width={50}
                    height={50}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-stone-800">Marek K.</div>
                    <div className="text-sm text-stone-500">Košice, SK</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 mb-6 italic">
                  "Vyskúšala som mnoho wellness programov, ale Mind Detox je iný. Je praktický, jemný a skutočne funguje. Vrelo odporúčam!"
                </p>
                <div className="flex items-center">
                  <Image
                    src="/lucia.jpeg"
                    alt="Emma L."
                    width={50}
                    height={50}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-stone-800">Lucia H.</div>
                    <div className="text-sm text-stone-500">Žilina, SK
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Free Bonus */}
      <section className="py-16 px-4 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <Gift className="w-16 h-16 text-amber-500 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Bezplatné bonusové zdroje</h2>
            <p className="text-xl text-stone-600">Získajte tieto cenné doplnky, keď sa dnes pripojíte k Mind Detox</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-stone-800 mb-2">PDF s 5-minútovými technikami pokoja</h3>
                <p className="text-stone-600">Rýchle metódy na zmiernenie stresu, ktoré môžete použiť kdekoľvek a kedykoľvek</p>
                <Badge className="mt-4 bg-emerald-100 text-emerald-700">Hodnota 29 $ - ZADARMO</Badge>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Moon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-stone-800 mb-2">Zvuková nahrávka vedenej spánkovej meditácie</h3>
                <p className="text-stone-600">20-minútové zvukové sedenie, ktoré vám pomôže pokojne zaspať</p>
                <Badge className="mt-4 bg-blue-100 text-blue-700">Hodnota 19 $ - ZADARMO</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="cta" className="py-16 px-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Začnite svoju cestu Mind Detox ešte dnes</h2>
          <p className="text-xl mb-8 opacity-90">
            Pridajte sa k tisícom, ktorí našli svoj vnútorný pokoj. Vaša cesta k pokoju sa začína tu.
          </p>

          <Card className="bg-white text-stone-800 max-w-md mx-auto mb-8">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-emerald-600 mb-2">47 €</div>
                <div className="text-lg text-stone-500 line-through mb-2">97 €</div>
                <Badge className="bg-red-100 text-red-700">Časovo obmedzené: 50% zľava</Badge>
              </div>

              <div className="flex items-center justify-center space-x-4 mb-6">
                <Timer className="w-5 h-5 text-amber-500" />
                <span className="text-sm font-medium">Ponuka vyprší o:</span>
              </div>

              <div className="flex justify-center space-x-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-stone-800">{timeLeft.hours.toString().padStart(2, "0")}</div>
                  <div className="text-xs text-stone-500">Hodiny</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-stone-800">
                    {timeLeft.minutes.toString().padStart(2, "0")}
                  </div>
                  <div className="text-xs text-stone-500">Minúty</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-stone-800">
                    {timeLeft.seconds.toString().padStart(2, "0")}
                  </div>
                  <div className="text-xs text-stone-500">Sekundy</div>
                </div>
              </div>

              <Button size="lg" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 text-sm lg:text-lg">
                Pripojte sa teraz — Začnite ešte dnes
              </Button>

              <p className="text-sm text-stone-500 mt-4">
                ✓ 14-dňová záruka vrátenia peňazí
                <br />✓ Okamžitý prístup ku všetkým materiálom
                <br />✓ Celoživotný prístup k aktualizáciám
              </p>
            </CardContent>
          </Card>

          <p className="text-lg opacity-90">Vaša cesta k pokoju sa začína tu. Urobte prvý krok ešte dnes.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-stone-800 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center gap-8">
            <div>
              <h3 className="text-xl font-bold">Mind Detox</h3>
            </div>
            <p className="text-stone-300">
              Pomáhame ľuďom nájsť vnútorný pokoj a duševnú jasnosť prostredníctvom vedomých praktík.
            </p>
          </div>
          <div className="border-t border-stone-700 mt-8 pt-8 text-center text-stone-400">
            <p>&copy; {new Date().getFullYear()} Mind Detox. Všetky práva vyhradené. Vytvorené spoločnosťou Futurio.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
