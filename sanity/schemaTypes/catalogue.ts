import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {hiddenField, imageWithAlt, orderField, productPhotos, seoFields} from './shared'

const productFields = (type: 'roofingProduct' | 'constructionProduct') => [
  defineField({name: 'name', title: 'Product name', type: 'string', validation: (r) => r.required()}),
  defineField({name: 'slug', title: 'Product ID', type: 'slug', options: {source: 'name'}, validation: (r) => r.required()}),
  defineField({name: 'description', title: 'Description', type: 'text', rows: 4, validation: (r) => r.required()}),
  imageWithAlt, productPhotos, orderRankField({type}), orderField, hiddenField,
  defineField({name: 'sourcePath', title: 'Original source page', type: 'string', readOnly: true, description: 'Migration provenance from hmartbs.com.'}),
]

const roofingProductFields = productFields('roofingProduct')

export const roofingProduct = defineType({
  name: 'roofingProduct', title: 'Roofing & cladding product', type: 'document',
  fields: [
    ...roofingProductFields.slice(0, 2),
    defineField({name: 'group', title: 'Filter category', type: 'string', options: {list: ['Roofing', 'Cladding & Panels']}, validation: (r) => r.required()}),
    ...roofingProductFields.slice(2),
  ],
  orderings: [orderRankOrdering],
  preview: {
    select: {title: 'name', subtitle: 'group', mainPhoto: 'image', firstAdditionalPhoto: 'photos.0'},
    prepare: ({title, subtitle, mainPhoto, firstAdditionalPhoto}) => ({title, subtitle, media: mainPhoto || firstAdditionalPhoto}),
  },
})

export const constructionProduct = defineType({
  name: 'constructionProduct', title: 'Construction product', type: 'document', fields: productFields('constructionProduct'),
  orderings: [orderRankOrdering],
  preview: {
    select: {title: 'name', subtitle: 'description', mainPhoto: 'image', firstAdditionalPhoto: 'photos.0'},
    prepare: ({title, subtitle, mainPhoto, firstAdditionalPhoto}) => ({title, subtitle, media: mainPhoto || firstAdditionalPhoto}),
  },
})

export const service = defineType({
  name: 'service', title: 'Service', type: 'document',
  fields: [
    defineField({name: 'name', title: 'Service name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Service ID', type: 'slug', options: {source: 'name'}, validation: (r) => r.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4, validation: (r) => r.required()}),
    imageWithAlt, orderRankField({type: 'service'}), orderField, hiddenField,
  ],
  orderings: [orderRankOrdering],
  preview: {select: {title: 'name', subtitle: 'description', media: 'image'}},
})

export const galleryImage = defineType({
  name: 'galleryImage', title: 'Gallery image', type: 'document',
  fields: [
    defineField({name: 'title', title: 'Internal title', type: 'string', validation: (r) => r.required()}),
    imageWithAlt,
    defineField({name: 'caption', title: 'Public caption', type: 'string'}),
    defineField({name: 'placement', title: 'Page placement', type: 'string', options: {list: ['Home', 'Roofing', 'Construction', 'Services', 'Gallery', 'About', 'Contact']}, validation: (r) => r.required()}),
    orderRankField({type: 'galleryImage'}), orderField, hiddenField,
  ],
  orderings: [orderRankOrdering],
  preview: {select: {title: 'title', subtitle: 'placement', media: 'image'}},
})

export const blogPost = defineType({
  name: 'blogPost', title: 'Blog post', type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'URL slug', type: 'slug', options: {source: 'title', maxLength: 96}, validation: (r) => r.required()}),
    defineField({name: 'excerpt', title: 'Summary', type: 'text', rows: 3, validation: (r) => r.required().max(240)}),
    imageWithAlt,
    defineField({name: 'author', title: 'Author/byline', type: 'string'}),
    defineField({name: 'publishedAt', title: 'Publish date', type: 'datetime'}),
    defineField({name: 'body', title: 'Article body', type: 'array', of: [{type: 'block'}, {type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string', validation: (r) => r.required()})]}], validation: (r) => r.required()}),
    hiddenField, ...seoFields,
  ],
  orderings: [{title: 'Newest first', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'image'}},
})
