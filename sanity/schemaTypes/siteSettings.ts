import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings', title: 'Site settings', type: 'document',
  description: 'The single source for HMART contact details, logo and social links.',
  fields: [
    defineField({name: 'businessName', title: 'Business name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'logo', title: 'Logo', type: 'image', description: 'Use a transparent PNG or SVG so the logo blends into the header.', options: {accept: 'image/png,image/svg+xml,image/webp'}}),
    defineField({name: 'phone', title: 'Display phone number', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'phoneHref', title: 'Phone link number', type: 'string', description: 'International format, for example +917994440164.', validation: (r) => r.required().regex(/^\+\d+$/)}),
    defineField({name: 'whatsapp', title: 'WhatsApp number', type: 'string', description: 'Digits only, including country code.', validation: (r) => r.required().regex(/^\d+$/)}),
    defineField({name: 'email', title: 'Email address', type: 'string', validation: (r) => r.required().email()}),
    defineField({name: 'address', title: 'Postal address', type: 'text', rows: 3, validation: (r) => r.required()}),
    defineField({name: 'mapUrl', title: 'Google Maps link', type: 'url', validation: (r) => r.required().uri({scheme: ['https']})}),
    defineField({name: 'socialLinks', title: 'Social links', type: 'array', of: [{type: 'object', fields: [
      defineField({name: 'label', title: 'Platform name', type: 'string', validation: (r) => r.required()}),
      defineField({name: 'url', title: 'Profile URL', type: 'url', validation: (r) => r.required().uri({scheme: ['https']})}),
    ], preview: {select: {title: 'label', subtitle: 'url'}}}]}),
  ],
  preview: {prepare: () => ({title: 'HMART site settings'})},
})
