import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button, WhatsAppIcon } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { JsonLd } from '@/components/seo/JsonLd';
import { businessInfo, servicePricing } from '@/lib/content/business';
import { servicesData, priorityIssues } from '@/lib/content/services';
import { regionsData } from '@/lib/content/regions';
import { priorityBrands } from '@/lib/content/brands';
import { faqData } from '@/lib/content/faq';
import { generateWhatsAppUrl } from '@/lib/whatsapp';
import { buildPageMetadata, buildFaqJsonLd } from '@/lib/seo';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServiceTabSwitcher } from '@/components/sections/ServiceTabSwitcher';
import { TradeInSection } from '@/components/sections/TradeInSection';
import { CommonIssuesChips } from '@/components/sections/CommonIssuesChips';
import { JabodetabekMapSection } from '@/components/sections/JabodetabekMapSection';

export const metadata: Metadata = buildPageMetadata({
  title: `${businessInfo.name} | Jasa Service Kulkas & Mesin Cuci Panggilan Bekasi, Jaktim & Jaksel`,
  description:
    "D'cool technical service melayani service dan perbaikan panggilan kulkas & mesin cuci LG, Samsung, Electrolux, serta merek lainnya di Bekasi, Jakarta Timur, dan Jakarta Selatan. Biaya kunjungan Rp 175.000, kunjungan & servis Rp 250.000 di luar sparepart.",
  path: '/',
  ogImage: '/images/kulkas-manifold-kompresor.jpg',
});

export default function HomePage() {
  return (
    <div>
      <JsonLd data={buildFaqJsonLd(faqData)} />
      {/* 1. Interactive Hero Section & Field Documentation Stage */}
      <HeroSection />

      {/* 2. Seksi Layanan Spesialis (Asymmetric Header + Interactive Filmstrip inside ServiceTabSwitcher) */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceTabSwitcher services={servicesData} />
        </div>
      </section>

      {/* 2.5 Seksi Transparansi Biaya & Fokus Merek Prioritas */}
      <section className="py-16 sm:py-20 bg-white border-t border-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 5 Columns: Standard Visit & Service Fee Ledger */}
          <div className="lg:col-span-5 bg-[#0E2A47] text-white rounded-card p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5 pb-4 border-b border-white/15">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Informasi Biaya di Awal
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Tarif Kunjungan &amp; Jasa Servis Transparan
              </h2>
            </div>

            <dl className="divide-y divide-white/15 text-xs sm:text-sm">
              <div className="py-3 flex items-baseline justify-between gap-4">
                <div>
                  <dt className="font-semibold text-white">Biaya Kunjungan / Pengecekan</dt>
                  <dd className="text-[11px] text-slate-300 mt-0.5">
                    Apabila perbaikan tidak dilanjutkan di lokasi
                  </dd>
                </div>
                <dd className="text-base sm:text-lg font-extrabold text-white tabular-nums flex-shrink-0">
                  {servicePricing.visitFeeFormatted}
                </dd>
              </div>

              <div className="py-3 flex items-baseline justify-between gap-4">
                <div>
                  <dt className="font-semibold text-white">Biaya Kunjungan &amp; Jasa Servis</dt>
                  <dd className="text-[11px] text-slate-300 mt-0.5">
                    Di luar sparepart jika nanti ada yang perlu diganti
                  </dd>
                </div>
                <dd className="text-base sm:text-lg font-extrabold text-emerald-300 tabular-nums flex-shrink-0">
                  {servicePricing.visitAndServiceFeeFormatted}
                </dd>
              </div>
            </dl>

            <p className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-white/15">
              {servicePricing.confirmationNote}
            </p>
          </div>

          {/* Right 7 Columns: Priority Brand Specialization Directory */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-primary-700">
                Spesialis Merek Prioritas (Bekasi, Jaktim &amp; Jaksel)
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
                Penanganan Unit LG, Samsung &amp; Electrolux
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Teknisi kami rutin menangani kulkas inverter, side-by-side, serta mesin cuci front loading dan top loading untuk merek berikut, maupun merek rumah tangga &amp; komersial lainnya:
              </p>
            </div>

            <div className="bg-white rounded-card border border-border divide-y divide-border overflow-hidden">
              {priorityBrands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/merek/${brand.slug}`}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-base sm:text-lg font-extrabold text-primary-900 group-hover:text-primary-700">
                        Service Kulkas &amp; Mesin Cuci {brand.name}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted">
                      {brand.tagline} • {brand.kulkasFocus.models[0]}, {brand.mesinCuciFocus.models[0]}
                    </p>
                  </div>
                  <span className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-primary-800 group-hover:text-primary-900 flex-shrink-0">
                    <span>Lihat Detail {brand.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>

            <p className="text-xs text-text-muted leading-relaxed">
              Melayani juga Sharp, Panasonic, Polytron, Aqua, Modena, Bosch, Toshiba, Gea &amp; RSA. {businessInfo.name} adalah layanan panggilan independen dan bukan pusat servis resmi merek tertentu.
            </p>
          </div>
        </div>
      </section>

      {/* 2.6 Seksi Menerima Tukar Tambah Baru & Bekas */}
      <section id="jual-beli-tukar-tambah" className="py-20 sm:py-28 bg-[#F8FAFC] border-t border-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <TradeInSection variant="compact" />
        </div>
      </section>

      {/* 3. Alur Kunjungan Teknisi (Asymmetric Editorial Process + Field Evidence) */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#F8FAFC] border-y border-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
                Alur Layanan Kunjungan Teknisi
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl">
                Urutan kerja terbuka dari kontak awal hingga unit kembali beroperasi normal di rumah Anda.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right text-xs text-text-muted">
              <span>Biaya kunjungan Rp 175.000 | Kunjungan &amp; servis Rp 250.000 di luar sparepart.</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* 3 Sequential Steps */}
            <div className="lg:col-span-7 divide-y divide-border border-y border-border bg-white px-6 sm:px-8 rounded-card border">
              <div className="py-6 flex items-start gap-4 sm:gap-5">
                <span className="w-8 h-8 rounded-full bg-primary-900 text-white text-xs font-bold tabular-nums flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-primary-900">
                    Kirim Merek, Keluhan &amp; Lokasi via WhatsApp
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Sampaikan merek perangkat (misalnya LG, Samsung, Electrolux), keluhan yang dialami, serta alamat Anda di wilayah fokus operasional kami (Bekasi, Jakarta Timur, atau Jakarta Selatan).
                  </p>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4 sm:gap-5">
                <span className="w-8 h-8 rounded-full bg-primary-900 text-white text-xs font-bold tabular-nums flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-primary-900">
                    Info Biaya Standar &amp; Konfirmasi Jam Kunjungan
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Kami menginformasikan biaya kunjungan &amp; servis {servicePricing.visitAndServiceFeeFormatted} ({servicePricing.sparepartNote}) atau biaya kunjungan {servicePricing.visitFeeFormatted}, lalu teknisi mengonfirmasi ulang waktu/jam kunjungannya sebelum berangkat.
                  </p>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4 sm:gap-5">
                <span className="w-8 h-8 rounded-full bg-primary-900 text-white text-xs font-bold tabular-nums flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-primary-900">
                    Pengecekan Fisik & Pengerjaan di Tempat
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    Pengukuran komponen dilakukan langsung di hadapan Anda. Perbaikan maupun penggantian suku cadang dikerjakan setelah rincian biaya disepakati.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Proof Column */}
            <div className="lg:col-span-5 flex flex-col justify-between p-2 bg-[#EEF2F6] rounded-card border border-border">
              <div className="relative aspect-[4/3] w-full h-full min-h-[260px] rounded-[10px] overflow-hidden bg-slate-200">
                <Image
                  src="/images/kulkas-cek-jalur-belakang.jpg"
                  alt="Teknisi melakukan pemeriksaan langsung komponen belakang kulkas di rumah pelanggan"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 460px"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E2A47]/95 via-[#0E2A47]/75 to-transparent pt-12 pb-4 px-5 text-white space-y-1">
                  <p className="text-sm font-bold">
                    Pemeriksaan Langsung Tanpa Angkut Unit
                  </p>
                  <p className="text-xs text-white/85 leading-relaxed">
                    Pengecekan kompresor, pengisian freon, hingga penggantian komponen mesin cuci diselesaikan langsung di lokasi Anda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Gejala Kerusakan yang Sering Ditangani (Interactive Diagnostic Workbench) */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
              Kerusakan yang Sering Ditangani
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Pilih kategori perangkat dan gejala kendala di bawah ini untuk melihat dokumentasi komponen serta tahapan pemeriksaan fisik teknisi kami.
            </p>
          </div>

          <CommonIssuesChips issues={priorityIssues} />
        </div>
      </section>

      {/* 5. Cakupan Wilayah Operasional */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#F8FAFC] border-y border-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <JabodetabekMapSection regions={regionsData} />
        </div>
      </section>

      {/* 6. Tanya Jawab (FAQ) */}
      <section id="faq" className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Informasi transparan mengenai biaya pemeriksaan, jadwal panggilan, dan alur kerja teknisi kami.
            </p>
          </div>

          <Accordion
            items={faqData.map((f) => ({
              id: f.id,
              title: f.question,
              content: f.answer,
            }))}
          />
        </div>
      </section>

      {/* 7. Kontak & Jadwal Kunjungan (Deep Navy Focus Block) */}
      <section className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="bg-[#0E2A47] text-white rounded-lg p-8 sm:p-14 border border-primary-900">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Jadwalkan Kunjungan Teknisi ke Lokasi Anda
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Tim teknisi <strong className="text-white font-semibold">{businessInfo.name}</strong> siap melayani area Bekasi, Jakarta Timur, dan Jakarta Selatan. Biaya kunjungan {servicePricing.visitFeeFormatted}, kunjungan &amp; servis {servicePricing.visitAndServiceFeeFormatted} ({servicePricing.sparepartNote}).
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="whatsapp"
                size="lg"
                href={generateWhatsAppUrl()}
                isExternal
                data-inpage-whatsapp
                className="w-full sm:w-auto"
              >
                <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
                <span>Chat Teknisi di WhatsApp</span>
              </Button>

              <a
                href={`tel:${businessInfo.whatsappNumber}`}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 text-sm font-semibold text-white/90 hover:text-white px-5 py-2.5 rounded border border-white/20 hover:border-white/40 transition-colors w-full sm:w-auto"
              >
                <span>Telepon: {businessInfo.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
