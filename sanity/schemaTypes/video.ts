import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {hiddenField, orderField} from './shared'

const youtubeUrlPattern = /^https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|embed\/)|youtu\.be\/)[A-Za-z0-9_-]{11}(?:[?&#/].*)?$/i

export const video = defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  description: 'YouTube videos displayed on the Roofing Materials, Construction Materials or Gallery page.',
  fields: [
    defineField({name: 'title', title: 'Public title', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'url',
      description: 'Paste a YouTube watch, Shorts, share or embed link.',
      validation: (r) => r.required().custom((value) => !value || youtubeUrlPattern.test(value) || 'Enter a valid YouTube video URL.'),
    }),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({
      name: 'placement',
      title: 'Show on page',
      type: 'string',
      options: {list: [
        {title: 'Roofing Materials', value: 'roofing'},
        {title: 'Construction Materials', value: 'construction'},
        {title: 'Gallery', value: 'gallery'},
      ], layout: 'radio'},
      validation: (r) => r.required(),
    }),
    orderRankField({type: 'video'}),
    orderField,
    hiddenField,
  ],
  orderings: [orderRankOrdering],
  preview: {
    select: {title: 'title', placement: 'placement'},
    prepare: ({title, placement}) => ({
      title,
      subtitle: placement === 'construction' ? 'Construction Materials' : placement === 'gallery' ? 'Gallery' : 'Roofing Materials',
    }),
  },
})
