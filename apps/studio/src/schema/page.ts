import {DocumentIcon} from '@sanity/icons/Document'
import {defineField, defineType} from 'sanity'

/**
 * A standing page of the Reading Site, such as About. It is this Studio's own type, not one of
 * the plugin's: the Writing Room finds its title, body and slug by itself, and shows `description`
 * under Details. Its body is the plugin's `body`, so a Page can hold everything a Post can.
 */
export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'prose', title: 'Prose', default: true},
    {name: 'details', title: 'Details'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'prose',
      validation: (rule) => rule.required().error('Every Page needs a title.'),
    }),
    defineField({
      name: 'body',
      type: 'body',
      group: 'prose',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'details',
      description: 'The Page’s address on the Reading Site: /about, for example.',
      options: {source: 'title', maxLength: 96},
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      group: 'details',
      description:
        'A sentence or two for search results and social cards. Leave empty to use the opening of the Page.',
      validation: (rule) =>
        rule.max(200).warning('Short descriptions read best: aim for under 200 characters.'),
    }),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current'},
    prepare: ({title, slug}) => ({
      title: title || 'Untitled',
      subtitle: slug ? `/${slug}` : undefined,
    }),
  },
})
