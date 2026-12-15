import {HomeIcon} from '@sanity/icons/Home'
import {defineField, defineType} from 'sanity'

export const availableHomesPage = defineType({
  name: 'availableHomesPage',
  title: 'Available Homes page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      initialValue: 'Available Homes',
    }),
    defineField({
      name: 'lede',
      title: 'Intro',
      type: 'text',
      rows: 3,
      description: 'Shown under the headline on the Available Homes page.',
    }),
    defineField({
      name: 'hero',
      title: 'Hero photo',
      type: 'figure',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Available Homes page'}
    },
  },
})
