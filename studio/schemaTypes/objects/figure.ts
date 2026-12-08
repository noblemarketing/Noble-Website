import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

export const figure = defineType({
  name: 'figure',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Image description',
      description: 'Short description of what is in the photo (accessibility and SEO).',
      type: 'string',
      validation: (rule) =>
        rule.required().warning('Add a short description for accessibility and SEO'),
    }),
  ],
  preview: {
    select: {alt: 'alt', media: 'asset'},
    prepare({alt, media}) {
      return {title: alt || 'Image', media}
    },
  },
})
