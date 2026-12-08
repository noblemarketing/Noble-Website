import {SearchIcon} from '@sanity/icons/Search'
import {defineField, defineType} from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'Search & social sharing',
  type: 'object',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Page title for search engines',
      type: 'string',
      validation: (rule) =>
        rule.max(70).warning('Keep this under 70 characters so it does not get cut off in Google'),
    }),
    defineField({
      name: 'description',
      title: 'Short summary for search engines',
      type: 'text',
      rows: 3,
      validation: (rule) =>
        rule.max(160).warning('Keep this under 160 characters so it does not get cut off'),
    }),
    defineField({
      name: 'image',
      title: 'Social sharing image',
      description: 'Recommended size: 1200 × 630 pixels.',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines?',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
