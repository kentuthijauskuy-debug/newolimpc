import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Star, Trophy, Users, Calendar, Mail, Phone, MapPin, Award, Target, BookOpen } from 'lucide-react'
import logoOsn from './assets/logo-osn.jpg'
import siswaBerprestasi from './assets/siswa-berprestasi.jpg'
import siswaBerprestasi2 from './assets/siswa-berprestasi-2.jpg'
import medali from './assets/medali.jpg'
import RegistrationForm from './components/RegistrationForm.jsx'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('beranda')
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)

  const handleOpenRegistration = () => {
    setIsRegistrationOpen(true)
  }

  const handleCloseRegistration = () => {
    setIsRegistrationOpen(false)
  }

  const olimpiadeList = [
    {
      nama: "Olimpiade Sains Nasional (OSN)",
      bidang: "Matematika, Fisika, Kimia, Biologi, Informatika",
      tingkat: "SD, SMP, SMA",
      deadline: "15 Maret 2025",
      status: "Pendaftaran Dibuka"
    },
    {
      nama: "Kompetisi Sains Madrasah (KSM)",
      bidang: "Matematika, IPA, IPS",
      tingkat: "MI, MTs, MA",
      deadline: "20 Maret 2025",
      status: "Pendaftaran Dibuka"
    },
    {
      nama: "Olimpiade Penelitian Siswa Indonesia (OPSI)",
      bidang: "Penelitian Sains",
      tingkat: "SMP, SMA",
      deadline: "25 Maret 2025",
      status: "Segera Dibuka"
    },
    {
      nama: "Festival Lomba Seni Siswa Nasional (FLS2N)",
      bidang: "Seni Musik, Tari, Teater",
      tingkat: "SD, SMP, SMA",
      deadline: "30 Maret 2025",
      status: "Segera Dibuka"
    }
  ]

  const testimoni = [
    {
      nama: "Andi Pratama",
      sekolah: "SMAN 1 Jakarta",
      prestasi: "Medali Emas OSN Matematika 2024",
      pesan: "Berkat bimbingan dari Olimpiade Center, saya berhasil meraih medali emas di OSN Matematika. Program persiapannya sangat terstruktur dan mentor-mentornya berpengalaman."
    },
    {
      nama: "Sari Dewi",
      sekolah: "SMPN 5 Bandung",
      prestasi: "Medali Perak OSN Fisika 2024",
      pesan: "Olimpiade Center memberikan materi yang sangat lengkap dan latihan soal yang menantang. Saya sangat terbantu dalam persiapan olimpiade."
    },
    {
      nama: "Budi Santoso",
      sekolah: "SMAN 3 Surabaya",
      prestasi: "Medali Perunggu OSN Kimia 2024",
      pesan: "Sistem pembelajaran online yang fleksibel memungkinkan saya belajar kapan saja. Terima kasih Olimpiade Center!"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={logoOsn} alt="Logo OSN" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h1 className="text-2xl font-bold text-blue-900">Olimpiade Center</h1>
                <p className="text-sm text-gray-600">Penyaluran Siswa Berprestasi</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#beranda" className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Beranda</a>
              <a href="#tentang" className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Tentang</a>
              <a href="#olimpiade" className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Olimpiade</a>
              <a href="#testimoni" className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Testimoni</a>
              <a href="#kontak" className="text-blue-900 hover:text-blue-600 font-medium transition-colors">Kontak</a>
            </nav>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleOpenRegistration}>Daftar Sekarang</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="beranda" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-blue-900 mb-6">
              Wujudkan Prestasi Terbaikmu di <span className="text-blue-600">Olimpiade Sains</span>
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Platform terpercaya untuk menyalurkan bakat siswa berprestasi ke berbagai kompetisi olimpiade tingkat nasional dan internasional
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3" onClick={handleOpenRegistration}>
                <Trophy className="mr-2 h-5 w-5" />
                Mulai Perjalanan
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-blue-600 text-blue-600 hover:bg-blue-50">
                <BookOpen className="mr-2 h-5 w-5" />
                Pelajari Lebih Lanjut
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-2">500+</h3>
                <p className="text-gray-600">Siswa Terdaftar</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-2">150+</h3>
                <p className="text-gray-600">Medali Diraih</p>
              </div>
              <div className="text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-2">95%</h3>
                <p className="text-gray-600">Tingkat Keberhasilan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang Section */}
      <section id="tentang" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-6">Tentang Olimpiade Center</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Olimpiade Center adalah platform terdepan dalam menyalurkan siswa-siswa berprestasi untuk mengikuti berbagai kompetisi olimpiade sains tingkat nasional dan internasional.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Dengan pengalaman lebih dari 10 tahun, kami telah membantu ratusan siswa meraih prestasi gemilang dan membuka jalan menuju masa depan yang cerah.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <h4 className="text-2xl font-bold text-blue-900">10+</h4>
                  <p className="text-gray-600">Tahun Pengalaman</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <h4 className="text-2xl font-bold text-blue-900">50+</h4>
                  <p className="text-gray-600">Mentor Berpengalaman</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src={siswaBerprestasi} alt="Siswa Berprestasi" className="rounded-lg shadow-xl w-full h-96 object-cover" />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-bold text-blue-900">4.9/5</span>
                  <span className="text-gray-600">Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daftar Olimpiade Section */}
      <section id="olimpiade" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Olimpiade Tersedia</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Berbagai kompetisi olimpiade yang dapat diikuti siswa untuk mengembangkan potensi dan meraih prestasi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {olimpiadeList.map((olimpiade, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl text-blue-900">{olimpiade.nama}</CardTitle>
                    <Badge variant={olimpiade.status === "Pendaftaran Dibuka" ? "default" : "secondary"}>
                      {olimpiade.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-600">
                    {olimpiade.bidang}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      Tingkat: {olimpiade.tingkat}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      Deadline: {olimpiade.deadline}
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700" onClick={handleOpenRegistration}>
                    Daftar Sekarang
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni Section */}
      <section id="testimoni" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Testimoni Siswa</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Dengarkan cerita sukses dari siswa-siswa yang telah meraih prestasi melalui Olimpiade Center
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimoni.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <CardTitle className="text-lg text-blue-900">{item.nama}</CardTitle>
                  <CardDescription>
                    {item.sekolah} • {item.prestasi}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 italic">"{item.pesan}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Siap Meraih Prestasi di Olimpiade?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Bergabunglah dengan ribuan siswa lainnya yang telah mempercayakan perjalanan olimpiade mereka kepada kami
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3" onClick={handleOpenRegistration}>
                Daftar Gratis Sekarang
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
                Konsultasi Gratis
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="bg-blue-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src={logoOsn} alt="Logo OSN" className="w-10 h-10 rounded-full object-cover" />
                <h3 className="text-xl font-bold">Olimpiade Center</h3>
              </div>
              <p className="text-blue-200 mb-4">
                Platform terpercaya untuk menyalurkan siswa berprestasi ke olimpiade sains nasional dan internasional.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Pendaftaran Olimpiade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bimbingan Persiapan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Konsultasi Gratis</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Materi Pembelajaran</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Olimpiade</h4>
              <ul className="space-y-2 text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">OSN Matematika</a></li>
                <li><a href="#" className="hover:text-white transition-colors">OSN Fisika</a></li>
                <li><a href="#" className="hover:text-white transition-colors">OSN Kimia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">OSN Biologi</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontak</h4>
              <div className="space-y-3 text-blue-200">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>info@olimpiadecenter.id</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+62 21 1234 5678</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Jakarta, Indonesia</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200">
            <p>&copy; 2025 Olimpiade Center. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>

      {/* Registration Form Modal */}
      <RegistrationForm 
        isOpen={isRegistrationOpen} 
        onClose={handleCloseRegistration} 
      />
    </div>
  )
}

export default App

