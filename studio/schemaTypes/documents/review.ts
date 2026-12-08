import {CommentIcon} from '@sanity/icons/Comment'
import {defineField, defineType} from 'sanity'

export const review = defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'attribution',
      title: 'Attribution',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'source',
      title: 'Source',
      description: 'e.g. Google, live Testimonials page',
      type: 'string',
    }),
    defineField({
      name: 'featured',
      title: 'Show in homepage rotator',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {title: 'attribution', subtitle: 'quote'},
  },
})
