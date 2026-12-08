import {PinIcon} from '@sanity/icons/Pin'
import {defineField, defineType} from 'sanity'

export const community = defineType({
  name: 'community',
  title: 'Community',
  type: 'document',
  icon: PinIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Community name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'City / area',
      type: 'string',
    }),
    defineField({
      name: 'summary',
      title: '1–2 sentence summary',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'figure',
    }),
    defineField({
      name: 'township',
      title: 'Township',
      type: 'string',
    }),
    defineField({
      name: 'schoolDistrict',
      title: 'School district',
      type: 'string',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'location', media: 'photo'},
  },
})
