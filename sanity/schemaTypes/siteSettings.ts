import {defineField, defineType} from 'sanity'
import {defaultThemeId, websiteThemes} from '../../lib/themes'
import {ThemeInput} from '../components/ThemeInput'
import {defaultDesignId, websiteDesigns} from '../../lib/designs'
import {DesignInput} from '../components/DesignInput'

export const siteSettings = defineType({
  name: 'siteSettings', title: 'Site settings', type: 'document',
  description: 'The single source for HMART website theme, contact details, logo and social links.',
  fields: [
    defineField({
      name: 'design', title: 'Website design', type: 'string',
      description: 'Choose the layout, typography, spacing and card style. Color palettes are selected separately below.',
      initialValue: defaultDesignId,
      options: {list: websiteDesigns.map(design => ({title: design.name, value: design.id}))},
      components: {input: DesignInput},
      validation: (r) => r.custom(value => !value || websiteDesigns.some(design => design.id === value) || 'Choose one of the available website designs.'),
    }),
    defineField({
      name: 'theme', title: 'Website theme', type: 'string',
      description: 'Choose one of 10 coordinated website palettes. Heritage is the original HMART look.',
      initialValue: defaultThemeId,
      options: {list: websiteThemes.map(theme => ({title: theme.name, value: theme.id}))},
      components: {input: ThemeInput},
      validation: (r) => r.custom(value => !value || websiteThemes.some(theme => theme.id === value) || 'Choose one of the available website themes.'),
    }),
    defineField({name: 'businessName', title: 'Business name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'logo', title: 'Logo', type: 'image', description: 'Use a transparent PNG or SVG so the logo blends into the header.', options: {accept: 'image/png,image/svg+xml,image/webp'}}),
    defineField({name: 'phone', title: 'Display phone number', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'phoneHref', title: 'Phone link number', type: 'string', description: 'International format, for example +917994440164.', validation: (r) => r.required().regex(/^\+\d+$/)}),
    defineField({name: 'whatsapp', title: 'WhatsApp number', type: 'string', description: 'Digits only, including country code.', validation: (r) => r.required().regex(/^\d+$/)}),
    defineField({name: 'email', title: 'Email address', type: 'string', validation: (r) => r.required().email()}),
    defineField({name: 'socialLinks', title: 'Social links', type: 'array', of: [{type: 'object', fields: [
      defineField({name: 'label', title: 'Platform name', type: 'string', validation: (r) => r.required()}),
      defineField({name: 'url', title: 'Profile URL', type: 'url', validation: (r) => r.required().uri({scheme: ['https']})}),
    ], preview: {select: {title: 'label', subtitle: 'url'}}}]}),
  ],
  preview: {prepare: () => ({title: 'HMART site settings'})},
})
