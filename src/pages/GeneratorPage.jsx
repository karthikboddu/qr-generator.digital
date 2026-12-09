import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import Generator from './Generator';
import { contentTypes } from '../data/contentTypes';
import { templates } from '../data/templates';
import NotFound from './NotFound';
import Seo from '../components/Seo';
import { GENERATOR_ALIASES } from '../data/generatorAliases';

function GeneratorPage() {
  const { slug } = useParams();

  // Duplicate URLs point at the one canonical page for that type.
  if (GENERATOR_ALIASES[slug]) {
    return <Navigate to={`/generator/${GENERATOR_ALIASES[slug]}`} replace />;
  }

  // 1. Check if it's a template slug
  const currentTemplate = templates.find(t => t.slug === slug);
  
  if (currentTemplate) {
    return (
      <>
        <Seo 
          title={currentTemplate.title}
          description={currentTemplate.seoDescription}
          path={`/generator/${currentTemplate.slug}`}
          jsonLd={[
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": currentTemplate.title,
              "applicationCategory": "UtilityApplication",
              "operatingSystem": "Web",
              "description": currentTemplate.seoDescription,
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "featureList": currentTemplate.features.join(', ')
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [{
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://qr-generator.cloud/"
              },{
                "@type": "ListItem",
                "position": 2,
                "name": "Generator",
                "item": "https://qr-generator.cloud/templates"
              },{
                "@type": "ListItem",
                "position": 3,
                "name": currentTemplate.title,
                "item": `https://qr-generator.cloud/generator/${currentTemplate.slug}`
              }]
            }
          ]}
        />
        <Generator initialContentType={currentTemplate.defaultValues.contentType} disableSeo />
      </>
    );
  }

  // 2. Check if it's a legacy/content-type slug (for backward compatibility)
  const currentContentType = contentTypes.find(ct => ct.id === slug);
  
  if (currentContentType) {
    return (
      <>
        <Seo 
          title={currentContentType.seoTitle || currentContentType.label + ' QR Code Generator'}
          description={currentContentType.seoDescription || currentContentType.description}
          path={`/generator/${currentContentType.id}`}
          jsonLd={[
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": `${currentContentType.label} QR Code Generator`,
              "operatingSystem": "Web",
              "applicationCategory": "UtilityApplication",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "description": currentContentType.description
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [{
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://qr-generator.cloud/"
              },{
                "@type": "ListItem",
                "position": 2,
                "name": "Generator",
                "item": "https://qr-generator.cloud/templates"
              },{
                "@type": "ListItem",
                "position": 3,
                "name": currentContentType.label,
                "item": `https://qr-generator.cloud/generator/${currentContentType.id}`
              }]
            }
          ]}
        />
        <Generator initialContentType={currentContentType.id} disableSeo />
      </>
    );
  }

  // 3. Not found
  return <NotFound />;
}

export default GeneratorPage;
