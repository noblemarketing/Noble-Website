import {ComposeIcon} from '@sanity/icons/Compose'
import {defineField, defineType} from 'sanity'

export const homeDesign = defineType({
  name: 'homeDesign',
  title: 'Home design',
  type: 'document',
  icon: ComposeIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Plan name',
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
    defineField({name: 'beds', title: 'Beds', type: 'number'}),
    defineField({name: 'baths', title: 'Baths', type: 'number'}),
    defineField({name: 'sqft', title: 'Square feet', type: 'number'}),
    defineField({name: 'startingPrice', title: 'Starting price', type: 'number'}),
    defineField({name: 'featured', title: 'Feature on homepage', type: 'boolean', initialValue: false}),
    defineField({name: 'photo', title: 'Hero / card photo', type: 'figure'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'slug.current', media: 'photo'},
  },
})
