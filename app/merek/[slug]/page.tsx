import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ChevronRight, ArrowRight, Phone, Check, ShieldAlert } from 'lucide-react';
import { Button, WhatsAppIcon } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { IssueRouteExplorer } from '@/components/sections/IssueRouteExplorer';
import { JsonLd } from '@/components/seo/JsonLd';
import { priorityBrands } from '@/lib/content/brands';
import { regionsData } from '@/lib/content/regions';
import { faqData } from '@/lib/content/faq';
import { businessInfo, servicePricing } from '@/lib/content/business';
import { generateWhatsAppUrl } from '@/lib/whatsapp';
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return priorityBrands.map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = priorityBrands.find((b) => b.slug === slug);

  if (!brand) {
    return {
      title: 'Merek Layanan Tidak Ditemukan',
    };
  }

  return buildPageMetadata({
    title: brand.seoTitle,
    description: brand.seoDescription,
    path: `/merek/${brand.slug}`,
    ogImage: '/images/kulkas-manifold-kompresor.jpg',
    keywords: brand.seoKeywords,
  });
}

export default async function BrandDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const brand = priorityBrands.find((b) => b.slug === slug);

  if (!brand) {
    notFound();
  }

  const otherBrands = priorityBrands.filter((b) => b.slug !== brand.slug);
  const relevantFaqs = faqData.filter(
    (f) => f.category === 'biaya' || f.category === 'umum' || f.category === 'kulkas'
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Beranda', path: '/' },
    { name: 'Layanan', path: '/layanan' },
    { name: `Service ${brand.name}`, path: `/merek/${brand.slug}` },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: `Jasa Service Kulkas & Mesin Cuci ${brand.name} Panggilan`,
    description: brand.summary,
    path: `/merek/${brand.slug}`,
    serviceType: `Layanan Independen Perbaikan Kulkas dan Mesin Cuci ${brand.name}`,
  });

  const faqJsonLd = buildFaqJsonLd(relevantFaqs);

  return (
    <div className="py-10 sm:py-14 space-y-16 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={[breadcrumbJsonLd, serviceJsonLd, faqJsonLd]} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
        <ol className="flex items-center space-x-2 flex-wrap">
          <li>
            <Link
              href="/"
              className="hover:text-primary-800 transition-colors focus-visible:ring-1 focus-visible:ring-focus rounded-sm py-0.5"
            >
              Beranda
            </Link>
          </li>
          <li className="flex items-center text-text-muted/60">
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </li>
          <li>
            <Link
              href="/layanan"
              className="hover:text-primary-800 transition-colors focus-visible:ring-1 focus-visible:ring-focus rounded-sm py-0.5"
            >
              Layanan
            </Link>
          </li>
          <li className="flex items-center text-text-muted/60">
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </li>
          <li className="text-text font-medium" aria-current="page">
            Service {brand.name}
          </li>
        </ol>
      </nav>

      {/* 1. Asymmetric Hero Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-border">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-primary-800 bg-[#EEF2F6] border border-border px-3 py-1.5 rounded-full">
            <span>Teknisi Panggilan Independen • Spesialis Unit {brand.name}</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-primary-900 tracking-tight leading-[1.12]">
              Jasa Service Kulkas &amp; Mesin Cuci {brand.name} Panggilan
            </h1>
            <p className="text-base sm:text-lg text-text-muted leading-relaxed">
              {brand.summary}
            </p>
          </div>

          {/* Transparent Standard Pricing Strip */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 sm:p-5 bg-[#F8FAFC] border border-border rounded-card text-xs sm:text-sm">
            <div>
              <dt className="text-xs text-text-muted font-medium">Biaya Kunjungan / Cek</dt>
              <dd className="font-extrabold text-primary-900 text-base sm:text-lg tabular-nums mt-0.5">
                {servicePricing.visitFeeFormatted}
              </dd>
              <dd className="text-[11px] text-text-muted mt-0.5">
                Jika perbaikan tidak dilanjutkan
              </dd>
            </div>
            <div className="sm:border-l sm:border-border sm:pl-4">
              <dt className="text-xs text-text-muted font-medium">Kunjungan &amp; Jasa Servis</dt>
              <dd className="font-extrabold text-emerald-800 text-base sm:text-lg tabular-nums mt-0.5">
                {servicePricing.visitAndServiceFeeFormatted}
              </dd>
              <dd className="text-[11px] text-text-muted mt-0.5">
                Di luar sparepart jika ada penggantian
              </dd>
            </div>
            <div className="sm:border-l sm:border-border sm:pl-4">
              <dt className="text-xs text-text-muted font-medium">Konfirmasi Kedatangan</dt>
              <dd className="font-bold text-primary-900 mt-0.5">
                Bekasi, Jaktim &amp; Jaksel
              </dd>
              <dd className="text-[11px] text-text-muted mt-0.5">
                Teknisi konfirmasi ulang jam kunjungan
              </dd>
            </div>
          </dl>

          {/* Primary Conversion Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
            <Button
              variant="whatsapp"
              size="lg"
              href={generateWhatsAppUrl({
                brand: brand.name,
                issue: `Service Kulkas / Mesin Cuci ${brand.name}`,
              })}
              isExternal
              data-inpage-whatsapp
              className="gap-2.5 shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
              <span>Pesan Teknisi {brand.name} via WhatsApp</span>
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href={`tel:${businessInfo.whatsappNumber}`}
              className="gap-2"
            >
              <Phone className="w-4 h-4 text-primary-800 flex-shrink-0" />
              <span>Telepon: {businessInfo.displayPhone}</span>
            </Button>
          </div>
        </div>

        {/* Right 5 Columns: Double-Bezel Field Documentation Frame */}
        <div className="lg:col-span-5">
          <div className="p-2 bg-[#EEF2F6] rounded-card border border-border">
            <div className="relative aspect-[4/3] rounded-[10px] overflow-hidden bg-slate-200">
              <Image
                src="/images/kulkas-manifold-kompresor.jpg"
                alt={`Dokumentasi pengecekan komponen pendingin dan inverter ${brand.name} di lokasi pelanggan`}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E2A47]/95 via-[#0E2A47]/70 to-transparent pt-12 pb-4 px-4">
                <p className="text-xs text-white/95 font-medium leading-snug">
                  Pemeriksaan fisik kompresor, sirkuit kelistrikan, serta modul inverter {brand.name} dilakukan terbuka di hadapan Anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Two-Column Architectural Spec Sheet: Kulkas vs Mesin Cuci */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
            Cakupan Penanganan Unit {brand.name}
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {brand.errorCodesNote}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 border border-border rounded-card overflow-hidden bg-white divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Column A: Kulkas */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="pb-4 border-b border-border space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-700">
                  Kategori Pendingin
                </span>
                <h3 className="text-xl font-extrabold text-primary-900">
                  Kulkas &amp; Freezer {brand.name}
                </h3>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-primary-900">
                  Seri &amp; Tipe yang Ditangani:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {brand.kulkasFocus.models.map((model) => (
                    <span
                      key={model}
                      className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-border text-xs font-semibold text-primary-900"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-primary-900">
                  Keluhan yang Sering Ditangani:
                </p>
                <ul className="space-y-2">
                  {brand.kulkasFocus.commonSymptoms.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-2 text-xs sm:text-sm text-text-muted"
                    >
                      <Check className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-text-muted leading-relaxed bg-[#F8FAFC] border border-border p-3.5 rounded-subtle">
                <strong className="font-semibold text-primary-900">Fokus Pengecekan: </strong>
                {brand.kulkasFocus.technicalNotes}
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="whatsapp"
                size="md"
                href={generateWhatsAppUrl({
                  category: 'kulkas',
                  brand: brand.name,
                  issue: `Service Kulkas ${brand.name}`,
                })}
                isExternal
                data-inpage-whatsapp
                className="w-full gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
                <span>Pesan Cek Kulkas {brand.name}</span>
              </Button>
            </div>
          </div>

          {/* Column B: Mesin Cuci */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="pb-4 border-b border-border space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-700">
                  Kategori Pencuci &amp; Pengering
                </span>
                <h3 className="text-xl font-extrabold text-primary-900">
                  Mesin Cuci {brand.name}
                </h3>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-primary-900">
                  Seri &amp; Tipe yang Ditangani:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {brand.mesinCuciFocus.models.map((model) => (
                    <span
                      key={model}
                      className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-border text-xs font-semibold text-primary-900"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-primary-900">
                  Keluhan yang Sering Ditangani:
                </p>
                <ul className="space-y-2">
                  {brand.mesinCuciFocus.commonSymptoms.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-2 text-xs sm:text-sm text-text-muted"
                    >
                      <Check className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-text-muted leading-relaxed bg-[#F8FAFC] border border-border p-3.5 rounded-subtle">
                <strong className="font-semibold text-primary-900">Fokus Pengecekan: </strong>
                {brand.mesinCuciFocus.technicalNotes}
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="whatsapp"
                size="md"
                href={generateWhatsAppUrl({
                  category: 'mesin-cuci',
                  brand: brand.name,
                  issue: `Service Mesin Cuci ${brand.name}`,
                })}
                isExternal
                data-inpage-whatsapp
                className="w-full gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
                <span>Pesan Cek Mesin Cuci {brand.name}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Independent Service Disclaimer */}
      <section className="bg-[#F8FAFC] border border-border rounded-card p-6 sm:p-7 flex items-start gap-4">
        <ShieldAlert
          className="w-5 h-5 text-primary-800 flex-shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
          <h2 className="text-sm sm:text-base font-bold text-primary-900">
            Keterangan Layanan Independen (Non-Authorized Service Center)
          </h2>
          <p>
            {businessInfo.name} merupakan penyedia jasa teknisi panggilan independen dan tidak berafiliasi maupun bertindak sebagai pusat servis resmi (authorized service center) dari pemegang merek {brand.name}. Penyebutan nama merek dan seri produk semata-mata menjelaskan cakupan kompatibilitas unit yang kami tangani langsung di lokasi pelanggan.
          </p>
        </div>
      </section>

      {/* 4. Regional Route Explorer (Bekasi, Jaktim, Jaksel) */}
      <IssueRouteExplorer
        regions={regionsData}
        issueTitle={`Service Kulkas & Mesin Cuci ${brand.name}`}
        category="kulkas"
      />

      {/* 5. Cross-Links to Other Priority Brands & Category Pages */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white rounded-card border border-border p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-primary-900">
            Layanan Merek Prioritas Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherBrands.map((other) => (
              <Link
                key={other.slug}
                href={`/merek/${other.slug}`}
                className="min-h-[52px] p-4 rounded-subtle border border-border bg-[#F8FAFC] hover:border-primary-700 transition-colors flex items-center justify-between gap-2 group"
              >
                <div>
                  <span className="block text-sm font-bold text-primary-900 group-hover:text-primary-700">
                    Service {other.name}
                  </span>
                  <span className="block text-[11px] text-text-muted mt-0.5">
                    {other.tagline}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary-900 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-card border border-border p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-primary-900">
            Panduan Kategori Perangkat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/layanan/service-kulkas"
              className="min-h-[52px] p-4 rounded-subtle border border-border bg-[#F8FAFC] hover:border-primary-700 transition-colors flex items-center justify-between gap-2 group"
            >
              <div>
                <span className="block text-sm font-bold text-primary-900 group-hover:text-primary-700">
                  Service Kulkas &amp; Freezer
                </span>
                <span className="block text-[11px] text-text-muted mt-0.5">
                  1/2 Pintu, Inverter, Side by Side
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary-900 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
            </Link>

            <Link
              href="/layanan/service-mesin-cuci"
              className="min-h-[52px] p-4 rounded-subtle border border-border bg-[#F8FAFC] hover:border-primary-700 transition-colors flex items-center justify-between gap-2 group"
            >
              <div>
                <span className="block text-sm font-bold text-primary-900 group-hover:text-primary-700">
                  Service Mesin Cuci
                </span>
                <span className="block text-[11px] text-text-muted mt-0.5">
                  Front Loading, Top Loading, Dryer
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary-900 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Contextual FAQ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4 border-t border-border">
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-2xl font-extrabold text-primary-900 tracking-tight">
            Informasi Biaya &amp; Jadwal Teknisi
          </h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Penjelasan transparan mengenai biaya kunjungan {servicePricing.visitFeeFormatted}, biaya kunjungan dan servis {servicePricing.visitAndServiceFeeFormatted} ({servicePricing.sparepartNote}), serta konfirmasi jadwal kedatangan.
          </p>
          <div className="pt-2">
            <Link
              href="/faq"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-primary-800 hover:text-primary-900 group"
            >
              <span>Lihat seluruh daftar FAQ</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Accordion
            items={relevantFaqs.map((f) => ({
              id: f.id,
              title: f.question,
              content: f.answer,
            }))}
          />
        </div>
      </section>

      {/* 7. Bottom Conversion Banner */}
      <div className="bg-[#0E2A47] text-white rounded-card p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Butuh Pengecekan Unit {brand.name} Hari Ini?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Biaya kunjungan {servicePricing.visitFeeFormatted}, kunjungan &amp; servis {servicePricing.visitAndServiceFeeFormatted} di luar sparepart jika ada yang perlu diganti. {servicePricing.confirmationNote}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-shrink-0">
          <Button
            variant="whatsapp"
            size="lg"
            href={generateWhatsAppUrl({
              brand: brand.name,
              issue: `Pesan Jadwal Teknisi Unit ${brand.name}`,
            })}
            isExternal
            data-inpage-whatsapp
            className="gap-2.5 w-full sm:w-auto"
          >
            <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
            <span>Chat WhatsApp Sekarang</span>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            href="/kontak"
            className="w-full sm:w-auto bg-white/10 text-white border-white/25 hover:bg-white/20"
          >
            <span>Isi Format Pemesanan</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
