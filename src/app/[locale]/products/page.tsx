import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {Header} from '@/components/Header';
import {Link} from '@/i18n/navigation';
import {products} from '@/lib/products';
import {getRopeContent} from '@/lib/rope-content';
import {absoluteUrl, languageAlternates} from '@/lib/site';
import type {AppLocale} from '@/i18n/routing';

type Props = {params: Promise<{locale: AppLocale}>};

const catalogCopy: Record<AppLocale, {title:string; label:string; intro:string}> = {
  zh:{title:'产品中心',label:'产品图册',intro:'钩编绳、编织绳与 MBR 膜丝内衬产品图册。点击产品查看规格并提交询盘。'},
  en:{title:'Product Center',label:'PRODUCT CATALOG',intro:'Explore crochet rope, braided rope and MBR membrane filament liners. Select a product to view specifications and request a quote.'},
  fr:{title:'Produits',label:'CATALOGUE PRODUITS',intro:'Découvrez nos cordes crochetées, cordes tressées et gaines pour membranes MBR. Sélectionnez un produit pour consulter ses spécifications et demander un devis.'},
  es:{title:'Productos',label:'CATÁLOGO DE PRODUCTOS',intro:'Explore cuerdas de ganchillo, cuerdas trenzadas y revestimientos para membranas MBR. Seleccione un producto para consultar sus especificaciones y solicitar un presupuesto.'},
  ja:{title:'製品一覧',label:'製品カタログ',intro:'かぎ編みロープ、編組ロープ、MBR膜糸ライナーをご紹介します。製品を選んで仕様を確認し、お問い合わせください。'},
  de:{title:'Produkte',label:'PRODUKTKATALOG',intro:'Entdecken Sie Häkelkordeln, Flechtseile und Innenliner für MBR-Membranen. Wählen Sie ein Produkt für technische Daten und eine Angebotsanfrage.'}
};

const catalogImages = [
  '/assets/geelung-white-rope-spool-no-label.jpg',
  '/assets/geelung-factory-spools.webp',
  '/assets/geelung-finished-braided-rope.jpg',
  '/assets/geelung-custom-crochet-cord-warm.jpg'
] as const;

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const copy = getRopeContent(locale);
  const path = '/products';
  const title = locale === 'zh' ? '编织绳与钩编绳产品中心' : 'Braided Rope & Crochet Rope Products';
  const description = locale === 'zh' ? '查看 GEELUNG 面向海外 B2B 采购的钩编绳、工业编织绳、MBR 膜丝内衬与定制产品。' : 'Explore GEELUNG crochet rope, industrial braided rope, MBR membrane filament liner and custom product options for global B2B procurement.';
  return {title: `${title} | GEELUNG`, description, keywords: copy.home.metaKeywords.split(','), alternates:{canonical:absoluteUrl(locale,path),languages:languageAlternates(path)}};
}

export default async function ProductsIndexPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const copy = getRopeContent(locale);
  const {title, intro, label} = catalogCopy[locale];

  return <><Header /><main className="catalog-page"><section className="catalog-showcase"><div className="catalog-shell"><header className="catalog-intro"><p>GEELUNG · {label}</p><h1>{title}</h1><span>{intro}</span></header><div className="catalog-grid">{products.map((product, index) => { const item = copy.products[product.key]; return <Link className="catalog-card" key={product.slug} href={`/products/${product.slug}`}><img src={catalogImages[index]} alt={locale === 'en' ? product.imageAlt : item.title} width="1200" height="900" loading={index === 0 ? 'eager' : 'lazy'} /><div><h2>{item.title}</h2><p>{item.description}</p></div></Link>; })}</div></div></section></main></>;
}
