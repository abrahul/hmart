import type {StructureResolver} from 'sanity/structure'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string, id: string) =>
  S.listItem().title(title).child(S.document().schemaType(type).documentId(id))

export const structure: StructureResolver = (S, context) => S.list().title('HMART content').items([
  singleton(S, 'siteSettings', 'Site settings', 'siteSettings'),
  S.divider(),
  S.listItem().title('Pages').child(S.documentTypeList('pageContent').title('Pages').defaultOrdering([{field: 'pageId', direction: 'asc'}])),
  orderableDocumentListDeskItem({type: 'service', title: 'Services', S, context}),
  orderableDocumentListDeskItem({type: 'roofingProduct', title: 'Roofing & cladding', S, context}),
  orderableDocumentListDeskItem({type: 'constructionProduct', title: 'Construction products', S, context}),
  orderableDocumentListDeskItem({type: 'video', title: 'Videos', S, context}),
  orderableDocumentListDeskItem({type: 'galleryImage', title: 'Gallery images', S, context}),
  S.divider(),
  S.listItem().title('Blog posts').child(S.documentTypeList('blogPost').title('Blog posts').defaultOrdering([{field: 'publishedAt', direction: 'desc'}])),
])
