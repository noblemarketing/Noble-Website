import {HomeIcon} from '@sanity/icons/Home'
import {defineField, defineType} from 'sanity'

export const home = defineType({
  name: 'home',
  title: 'Home',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      description: 'Never change this once published. Sold homes keep the same URL.',
      type: 'slug',
      options: {source: 'address'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'city', title: 'City', type: 'string'}),
    defineField({name: 'state', title: 'State', type: 'string', initialValue: 'PA'}),
    defineField({name: 'price', title: 'Price', type: 'number'}),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Available', value: 'available'},
          {title: 'Under contract', value: 'under-contract'},
          {title: 'Sold', value: 'sold'},
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'beds', title: 'Beds', type: 'number'}),
    defineField({name: 'baths', title: 'Baths', type: 'number'}),
    defineField({name: 'sqft', title: 'Square feet', type: 'number'}),
    defineField({
      name: 'community',
      title: 'Community',
      description: 'Optional. Homes not in a community still appear on Available Homes.',
      type: 'reference',
      to: [{type: 'community'}],
    }),
    defineField({
      name: 'design',
      title: 'Home design',
      type: 'reference',
      to: [{type: 'homeDesign'}],
    }),
    defineField({name: 'photo', title: 'Primary photo', type: 'figure'}),
    defineField({name: 'openHouse', title: 'Open house note', type: 'string'}),
  ],
  preview: {
    select: {title: 'address', status: 'status', media: 'photo'},
    prepare({title, status, media}) {
      return {title: title || 'Home', subtitle: status, media}
    },
  },
})
