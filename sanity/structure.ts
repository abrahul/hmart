import type {StructureResolver} from 'sanity/structure'

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string, id: string) =>
  S.listItem().title(title).child(S.document().schemaType(type).documentId(id))

export const structure: StructureResolver = (S) => S.list().title('HMART content').items([
  singleton(S, 'siteSettings', 'Site settings', 'siteSettings'),
  S.divider(),
  S.listItem().title('Pages').child(S.documentTypeList('pageContent').title('Pages').defaultOrdering([{field: 'pageId', direction: 'asc'}])),
  S.listItem().title('Services').child(S.documentTypeList('service').title('Services').defaultOrdering([{field: 'order', direction: 'asc'}])),
  S.listItem().title('Roofing & cladding').child(S.documentTypeList('roofingProduct').title('Roofing & cladding').defaultOrdering([{field: 'order', direction: 'asc'}])),
  S.listItem().title('Construction products').child(S.documentTypeList('constructionProduct').title('Construction products').defaultOrdering([{field: 'order', direction: 'asc'}])),
  S.listItem().title('Videos').child(S.documentTypeList('video').title('Videos').defaultOrdering([{field: 'order', direction: 'asc'}])),
  S.listItem().title('Gallery images').child(S.documentTypeList('galleryImage').title('Gallery images').defaultOrdering([{field: 'order', direction: 'asc'}])),
  S.divider(),
  S.listItem().title('Blog posts').child(S.documentTypeList('blogPost').title('Blog posts').defaultOrdering([{field: 'publishedAt', direction: 'desc'}])),
])
