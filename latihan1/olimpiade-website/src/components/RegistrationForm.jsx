import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { X, User, Mail, Phone, School, Calendar, MapPin } from 'lucide-react'

const RegistrationForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    namaLengkap: '',
    tanggalLahir: '',
    jenisKelamin: '',
    email: '',
    nomorTelepon: '',
    asalSekolah: '',
    jenjangPendidikan: '',
    bidangOlimpiade: '',
    alamat: '',
    motivasi: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.namaLengkap.trim()) {
      newErrors.namaLengkap = 'Nama lengkap wajib diisi'
    }

    if (!formData.tanggalLahir) {
      newErrors.tanggalLahir = 'Tanggal lahir wajib diisi'
    }

    if (!formData.jenisKelamin) {
      newErrors.jenisKelamin = 'Jenis kelamin wajib dipilih'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email wajib diisi'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid'
    }

    if (!formData.nomorTelepon.trim()) {
      newErrors.nomorTelepon = 'Nomor telepon wajib diisi'
    } else if (!/^[0-9+\-\s()]+$/.test(formData.nomorTelepon)) {
      newErrors.nomorTelepon = 'Format nomor telepon tidak valid'
    }

    if (!formData.asalSekolah.trim()) {
      newErrors.asalSekolah = 'Asal sekolah wajib diisi'
    }

    if (!formData.jenjangPendidikan) {
      newErrors.jenjangPendidikan = 'Jenjang pendidikan wajib dipilih'
    }

    if (!formData.bidangOlimpiade) {
      newErrors.bidangOlimpiade = 'Bidang olimpiade wajib dipilih'
    }

    if (!formData.alamat.trim()) {
      newErrors.alamat = 'Alamat wajib diisi'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Show success message
      alert('Pendaftaran berhasil! Kami akan menghubungi Anda dalam 1-2 hari kerja.')
      
      // Reset form
      setFormData({
        namaLengkap: '',
        tanggalLahir: '',
        jenisKelamin: '',
        email: '',
        nomorTelepon: '',
        asalSekolah: '',
        jenjangPendidikan: '',
        bidangOlimpiade: '',
        alamat: '',
        motivasi: ''
      })
      
      onClose()
    } catch (error) {
      alert('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <Card className="border-0 shadow-2xl">
          <CardHeader className="relative">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <CardTitle className="text-2xl text-blue-900 pr-12">
              Pendaftaran Siswa Olimpiade
            </CardTitle>
            <CardDescription>
              Isi formulir di bawah ini untuk mendaftar sebagai peserta olimpiade
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nama Lengkap */}
              <div className="space-y-2">
                <Label htmlFor="namaLengkap" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Nama Lengkap *
                </Label>
                <Input
                  id="namaLengkap"
                  value={formData.namaLengkap}
                  onChange={(e) => handleInputChange('namaLengkap', e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className={errors.namaLengkap ? 'border-red-500' : ''}
                />
                {errors.namaLengkap && (
                  <p className="text-sm text-red-500">{errors.namaLengkap}</p>
                )}
              </div>

              {/* Tanggal Lahir */}
              <div className="space-y-2">
                <Label htmlFor="tanggalLahir" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Tanggal Lahir *
                </Label>
                <Input
                  id="tanggalLahir"
                  type="date"
                  value={formData.tanggalLahir}
                  onChange={(e) => handleInputChange('tanggalLahir', e.target.value)}
                  className={errors.tanggalLahir ? 'border-red-500' : ''}
                />
                {errors.tanggalLahir && (
                  <p className="text-sm text-red-500">{errors.tanggalLahir}</p>
                )}
              </div>

              {/* Jenis Kelamin */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Jenis Kelamin *
                </Label>
                <Select
                  value={formData.jenisKelamin}
                  onValueChange={(value) => handleInputChange('jenisKelamin', value)}
                >
                  <SelectTrigger className={errors.jenisKelamin ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Pilih jenis kelamin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="laki-laki">Laki-laki</SelectItem>
                    <SelectItem value="perempuan">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
                {errors.jenisKelamin && (
                  <p className="text-sm text-red-500">{errors.jenisKelamin}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Alamat Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="contoh@email.com"
                  className={errors.email ? 'border-red-500' : ''}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Nomor Telepon */}
              <div className="space-y-2">
                <Label htmlFor="nomorTelepon" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Nomor Telepon *
                </Label>
                <Input
                  id="nomorTelepon"
                  value={formData.nomorTelepon}
                  onChange={(e) => handleInputChange('nomorTelepon', e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className={errors.nomorTelepon ? 'border-red-500' : ''}
                />
                {errors.nomorTelepon && (
                  <p className="text-sm text-red-500">{errors.nomorTelepon}</p>
                )}
              </div>

              {/* Asal Sekolah */}
              <div className="space-y-2">
                <Label htmlFor="asalSekolah" className="flex items-center gap-2">
                  <School className="h-4 w-4" />
                  Asal Sekolah *
                </Label>
                <Input
                  id="asalSekolah"
                  value={formData.asalSekolah}
                  onChange={(e) => handleInputChange('asalSekolah', e.target.value)}
                  placeholder="Nama sekolah"
                  className={errors.asalSekolah ? 'border-red-500' : ''}
                />
                {errors.asalSekolah && (
                  <p className="text-sm text-red-500">{errors.asalSekolah}</p>
                )}
              </div>

              {/* Jenjang Pendidikan */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <School className="h-4 w-4" />
                  Jenjang Pendidikan *
                </Label>
                <Select
                  value={formData.jenjangPendidikan}
                  onValueChange={(value) => handleInputChange('jenjangPendidikan', value)}
                >
                  <SelectTrigger className={errors.jenjangPendidikan ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Pilih jenjang pendidikan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sd">SD/MI</SelectItem>
                    <SelectItem value="smp">SMP/MTs</SelectItem>
                    <SelectItem value="sma">SMA/MA/SMK</SelectItem>
                  </SelectContent>
                </Select>
                {errors.jenjangPendidikan && (
                  <p className="text-sm text-red-500">{errors.jenjangPendidikan}</p>
                )}
              </div>

              {/* Bidang Olimpiade */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <School className="h-4 w-4" />
                  Bidang Olimpiade yang Diminati *
                </Label>
                <Select
                  value={formData.bidangOlimpiade}
                  onValueChange={(value) => handleInputChange('bidangOlimpiade', value)}
                >
                  <SelectTrigger className={errors.bidangOlimpiade ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Pilih bidang olimpiade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="matematika">Matematika</SelectItem>
                    <SelectItem value="fisika">Fisika</SelectItem>
                    <SelectItem value="kimia">Kimia</SelectItem>
                    <SelectItem value="biologi">Biologi</SelectItem>
                    <SelectItem value="informatika">Informatika</SelectItem>
                    <SelectItem value="ipa">IPA</SelectItem>
                    <SelectItem value="ips">IPS</SelectItem>
                  </SelectContent>
                </Select>
                {errors.bidangOlimpiade && (
                  <p className="text-sm text-red-500">{errors.bidangOlimpiade}</p>
                )}
              </div>

              {/* Alamat */}
              <div className="space-y-2">
                <Label htmlFor="alamat" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Alamat Lengkap *
                </Label>
                <Textarea
                  id="alamat"
                  value={formData.alamat}
                  onChange={(e) => handleInputChange('alamat', e.target.value)}
                  placeholder="Masukkan alamat lengkap"
                  className={errors.alamat ? 'border-red-500' : ''}
                  rows={3}
                />
                {errors.alamat && (
                  <p className="text-sm text-red-500">{errors.alamat}</p>
                )}
              </div>

              {/* Motivasi */}
              <div className="space-y-2">
                <Label htmlFor="motivasi">
                  Motivasi Mengikuti Olimpiade (Opsional)
                </Label>
                <Textarea
                  id="motivasi"
                  value={formData.motivasi}
                  onChange={(e) => handleInputChange('motivasi', e.target.value)}
                  placeholder="Ceritakan motivasi Anda mengikuti olimpiade"
                  rows={4}
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Mengirim...' : 'Daftar Sekarang'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default RegistrationForm

