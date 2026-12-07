import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageWithAlt, seoFields} from './shared'

export const pageContent = defineType({
  name: 'pageContent', title: 'Page content', type: 'document',
  fields: [
    defineField({name: 'pageId', title: 'Page', type: 'string', readOnly: true, validation: (r) => r.required(), options: {list: [
      {title: 'Home', value: 'home'}, {title: 'Roofing Materials', value: 'roofing'}, {title: 'Construction Materials', value: 'construction'},
      {title: 'Services', value: 'services'}, {title: 'Gallery', value: 'gallery'}, {title: 'Contact Us', value: 'contact'}, {title: 'About Us', value: 'about'}, {title: 'Blog', value: 'blog'},
    ]}}),
    defineField({name: 'eyebrow', title: 'Page eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Main heading', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'description', title: 'Introduction', type: 'text', rows: 4, validation: (r) => r.required()}),
    imageWithAlt,
    defineField({name: 'primaryButton', title: 'Primary button', type: 'object', fields: [
      defineField({name: 'label', title: 'Button text', type: 'string'}), defineField({name: 'href', title: 'Link', type: 'string'}),
    ]}),
    defineField({name: 'secondaryButton', title: 'Secondary button', type: 'object', fields: [
      defineField({name: 'label', title: 'Button text', type: 'string'}), defineField({name: 'href', title: 'Link', type: 'string'}),
    ]}),
    defineField({name: 'sections', title: 'Editable page sections', type: 'array', description: 'Reorder sections by dragging. Hide a section without deleting it.', of: [
      defineArrayMember({type: 'object', name: 'pageSection', fields: [
        defineField({name: 'key', title: 'Section key', type: 'string', description: 'Used by the design. Keep the seeded value unchanged.', validation: (r) => r.required()}),
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 4}),
        defineField({name: 'buttonLabel', title: 'Button text', type: 'string'}),
        defineField({name: 'buttonHref', title: 'Button link', type: 'string'}),
        defineField({name: 'hidden', title: 'Hide section', type: 'boolean', initialValue: false}),
      ], preview: {select: {title: 'heading', subtitle: 'key'}}}),
    ]}),
    ...seoFields,
  ],
  preview: {select: {title: 'heading', subtitle: 'pageId'}},
})
