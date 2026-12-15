import {defineArrayMember, defineField} from 'sanity'

export const imageWithAlt = defineField({
  name: 'image',
  title: 'Photo',
  type: 'image',
  description: 'Upload or replace the image shown on the website.',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Describe the meaningful content of the image for screen-reader users.',
      validation: (rule) => rule.required().min(4).warning('Add useful alt text.'),
    }),
    defineField({
      name: 'credit',
      title: 'Credit or status label',
      type: 'string',
      description: 'For example: Source-site product image or Illustrative stock photography.',
    }),
  ],
})

export const productPhotos = defineField({
  name: 'photos',
  title: 'Additional photos',
  type: 'array',
  description: 'Add more views of this product. Drag photos to control their website order.',
  of: [
    defineArrayMember({
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describe this view for screen-reader users.',
          validation: (rule) => rule.required().min(4).warning('Add useful alt text.'),
        }),
        defineField({
          name: 'credit',
          title: 'Credit or status label',
          type: 'string',
        }),
      ],
    }),
  ],
  validation: (rule) => rule.max(12).unique(),
})

export const orderField = defineField({
  name: 'order', title: 'Previous numeric order', type: 'number', initialValue: 100,
  description: 'Retained for compatibility. Use drag and drop in the Studio list to change the website order.',
  hidden: true,
  readOnly: true,
  validation: (rule) => rule.required().integer().min(0),
})

export const hiddenField = defineField({
  name: 'hidden', title: 'Hide from website', type: 'boolean', initialValue: false,
  description: 'Keep the item in Studio without showing it on the public website.',
})

export const seoFields = [
  defineField({name: 'seoTitle', title: 'SEO title', type: 'string', validation: (r) => r.max(70).warning('Aim for 50–60 characters.')}),
  defineField({name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3, validation: (r) => r.max(170).warning('Aim for about 150–160 characters.')}),
  defineField({name: 'seoImage', title: 'Social sharing image', type: 'image', options: {hotspot: true}}),
]

export const portableText = {
  name: 'body', title: 'Article body', type: 'array',
  of: [
    defineArrayMember({type: 'block'}),
    defineArrayMember({type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string', validation: (r) => r.required()})]}),
  ],
}
