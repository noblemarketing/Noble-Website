import {CogIcon} from '@sanity/icons/Cog'
import {CommentIcon} from '@sanity/icons/Comment'
import {ComposeIcon} from '@sanity/icons/Compose'
import {HomeIcon} from '@sanity/icons/Home'
import {PinIcon} from '@sanity/icons/Pin'
import type {StructureResolver} from 'sanity/structure'

const SINGLETONS = [
  {type: 'siteSettings', title: 'Site settings', icon: CogIcon},
  {type: 'availableHomesPage', title: 'Available Homes page', icon: HomeIcon},
] as const

const singletonTypes = new Set(SINGLETONS.map((item) => item.type))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...SINGLETONS.map((item) =>
        S.listItem()
          .title(item.title)
          .id(item.type)
          .icon(item.icon)
          .child(S.document().schemaType(item.type).documentId(item.type).title(item.title)),
      ),
      S.divider(),
      S.documentTypeListItem('home').title('Homes').icon(HomeIcon),
      S.documentTypeListItem('homeDesign').title('Home designs').icon(ComposeIcon),
      S.documentTypeListItem('community').title('Communities').icon(PinIcon),
      S.documentTypeListItem('review').title('Reviews').icon(CommentIcon),
    ])

export {singletonTypes}
