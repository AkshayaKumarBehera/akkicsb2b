import { NgModule } from '@angular/core';
import { translationChunksConfig, translations } from "@spartacus/assets";
import { FeaturesConfig, I18nConfig, OccConfig, provideConfig, RoutingConfig, SiteContextConfig } from "@spartacus/core";
import { defaultB2bOccConfig } from "@spartacus/setup";
import { defaultCmsContentProviders, layoutConfig, mediaConfig } from "@spartacus/storefront";

@NgModule({
  declarations: [],
  imports: [
  ],
  providers: [provideConfig(layoutConfig), provideConfig(mediaConfig), ...defaultCmsContentProviders, provideConfig(<OccConfig>{
    backend: {
      occ: {
        baseUrl: 'https://localhost:9002',
      }
    },
  }), provideConfig(<SiteContextConfig>{
    // This storefront is the B2B one: always powertools-spa (a bare localhost URL would match electronics-spa).
    context: {
      baseSite: ['powertools-spa'],
      language: ['en'],
      currency: ['USD'],
      urlParameters: ['baseSite', 'language', 'currency'],
    },
  }), provideConfig(<I18nConfig>{
    i18n: {
      resources: translations,
      chunks: translationChunksConfig,
      fallbackLang: 'en'
    },
  }), provideConfig(<FeaturesConfig>{
    features: {
      level: '2211.19'
    }
  }), provideConfig(<RoutingConfig>{
    routing: {
      routes: {
        // The buying assistant links products by code; the name segment is optional.
        product: { paths: ['product/:productCode/:name', 'product/:productCode'], paramsMapping: { productCode: 'code' } },
      },
    },
  }), provideConfig(defaultB2bOccConfig)]
})
export class SpartacusConfigurationModule { }
